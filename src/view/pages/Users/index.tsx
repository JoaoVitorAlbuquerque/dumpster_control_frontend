import { Pencil, Plus, Send } from "lucide-react";
import { ROLE_LABELS } from "../../../app/config/roles";
import { Button } from "../../components/Button";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import { UserFormModal } from "./components/UserFormModal";
import { useUsersPageController } from "./useUsersPageController";

export function UsersPage() {
  const controller = useUsersPageController();

  return (
    <div>
      <div className="mb-4 bg-white rounded-md px-4 py-3 flex flex-col gap-3">
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <input
            value={controller.search}
            onChange={(event) => controller.setSearch(event.target.value)}
            placeholder="Buscar por nome ou e-mail..."
            className="h-[52px] px-3 rounded-lg border border-gray-500 flex-1"
          />
          <div className="w-full md:w-52">
            <Select
              placeholder="Papel"
              value={controller.role}
              onChange={controller.setRole}
              options={[
                { value: "ALL", label: "Todos os papéis" },
                { value: "ADMIN", label: "Administrador" },
                { value: "OPERATOR", label: "Operador" },
                { value: "USER", label: "Cidadão" },
              ]}
            />
          </div>
          <div className="w-full md:w-44">
            <Select
              placeholder="Status"
              value={controller.status}
              onChange={controller.setStatus}
              options={[
                { value: "ALL", label: "Todos os status" },
                { value: "active", label: "Ativo" },
                { value: "inactive", label: "Inativo" },
              ]}
            />
          </div>
          <Button type="button" onClick={controller.openCreate}>
            <Plus className="w-4 h-4 mr-1" /> Novo usuário
          </Button>
        </div>
        <span className="text-sm text-gray-600">
          {controller.totalCount} usuário(s)
        </span>
      </div>

      {controller.isLoading && (
        <div className="py-12 flex justify-center">
          <Spinner />
        </div>
      )}

      {!controller.isLoading && controller.users.length === 0 && (
        <p className="bg-white rounded-md p-8 text-center text-gray-500">
          Nenhum usuário encontrado.
        </p>
      )}

      {!controller.isLoading && controller.users.length > 0 && (
        <>
          <div className="hidden md:block bg-white rounded-md overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Nome</th>
                  <th className="p-3">E-mail</th>
                  <th className="p-3">Papel</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Convite</th>
                  <th className="p-3">Ações</th>
                </tr>
              </thead>
              <tbody>
                {controller.users.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="p-3 font-medium">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{ROLE_LABELS[user.role]}</td>
                    <td className="p-3">
                      {user.isActive ? "Ativo" : "Inativo"}
                    </td>
                    <td className="p-3">
                      {user.invitationPending ? "Pendente" : "Aceito"}
                    </td>
                    <td className="p-3 flex gap-3">
                      <button
                        title="Editar"
                        onClick={() => controller.openEdit(user)}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {user.invitationPending && (
                        <button
                          title="Reenviar convite"
                          disabled={controller.isResending}
                          onClick={() => controller.resendInvite(user.id)}
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {controller.users.map((user) => (
              <article key={user.id} className="bg-white rounded-md p-4">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
                <p className="text-sm mt-2">
                  {ROLE_LABELS[user.role]} ·{" "}
                  {user.isActive ? "Ativo" : "Inativo"}
                </p>
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => controller.openEdit(user)}
                    className="text-sm underline"
                  >
                    Editar
                  </button>
                  {user.invitationPending && (
                    <button
                      onClick={() => controller.resendInvite(user.id)}
                      className="text-sm underline"
                    >
                      Reenviar convite
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-gray-600">
              {controller.showing.from}–{controller.showing.to} de{" "}
              {controller.totalCount}
            </span>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                disabled={controller.page === 1}
                onClick={() => controller.setPage(controller.page - 1)}
              >
                Anterior
              </Button>
              <Button
                variant="ghost"
                disabled={controller.page === controller.totalPages}
                onClick={() => controller.setPage(controller.page + 1)}
              >
                Próxima
              </Button>
            </div>
          </div>
        </>
      )}

      {controller.isCreating && (
        <UserFormModal
          onClose={controller.closeCreate}
          onSaved={controller.refresh}
        />
      )}
      {controller.editing && (
        <UserFormModal
          user={controller.editing}
          onClose={controller.closeEdit}
          onSaved={controller.refresh}
        />
      )}
    </div>
  );
}
