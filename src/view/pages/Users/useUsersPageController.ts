import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { usersService } from "../../../app/services/usersService.ts";
import type { Role } from "../../../app/config/roles";
import type { ManagedUser } from "../../../app/entities/User";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";

const LIMIT = 10;

export function useUsersPageController() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<Role | undefined>();
  const [status, setStatus] = useState<"active" | "inactive" | undefined>();
  const [editing, setEditing] = useState<ManagedUser>();
  const [isCreating, setIsCreating] = useState(false);

  const query = useQuery({
    queryKey: ["users", { page, search, role, status }],
    queryFn: () =>
      usersService.getAll({
        page,
        limit: LIMIT,
        search: search || undefined,
        role,
        isActive: status === undefined ? undefined : status === "active",
      }),
  });

  const resend = useMutation({
    mutationFn: usersService.resendInvite,
    onSuccess: () => toast.success("Convite reenviado com sucesso!"),
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "Não foi possível reenviar o convite."),
      ),
  });

  const totalCount = query.data?.totalCount ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / LIMIT));

  return {
    users: query.data?.data ?? [],
    totalCount,
    totalPages,
    page,
    search,
    role,
    status,
    editing,
    isCreating,
    isLoading: query.isLoading,
    setSearch: (value: string) => {
      setSearch(value);
      setPage(1);
    },
    setRole: (value: string) => {
      setRole((value === "ALL" ? undefined : value) as Role | undefined);
      setPage(1);
    },
    setStatus: (value: string) => {
      setStatus(
        (value === "ALL" ? undefined : value) as
          | "active"
          | "inactive"
          | undefined,
      );
      setPage(1);
    },
    setPage,
    openCreate: () => setIsCreating(true),
    closeCreate: () => setIsCreating(false),
    openEdit: setEditing,
    closeEdit: () => setEditing(undefined),
    resendInvite: (id: string) => resend.mutate(id),
    isResending: resend.isPending,
    refresh: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    showing: useMemo(
      () => ({
        from: totalCount ? (page - 1) * LIMIT + 1 : 0,
        to: Math.min(page * LIMIT, totalCount),
      }),
      [page, totalCount],
    ),
  };
}
