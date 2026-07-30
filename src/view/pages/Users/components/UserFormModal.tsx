import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Modal } from "../../../components/Modal";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { Button } from "../../../components/Button";
import { usersService } from "../../../../app/services/usersService.ts";
import type { ManagedUser } from "../../../../app/entities/User";
import type { Role } from "../../../../app/config/roles";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";

const roles = [
  { value: "ADMIN", label: "Administrador" },
  { value: "OPERATOR", label: "Operador" },
  { value: "USER", label: "Cidadão" },
];

interface UserFormModalProps {
  user?: ManagedUser;
  onClose(): void;
  onSaved(): Promise<unknown>;
}

export function UserFormModal({ user, onClose, onSaved }: UserFormModalProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState(user?.role ?? "OPERATOR");
  const [isActive, setIsActive] = useState(user?.isActive ?? true);

  const mutation = useMutation({
    mutationFn: () =>
      user
        ? usersService.update({
            id: user.id,
            name,
            role: role as Exclude<Role, "SUPER_ADMIN">,
            isActive,
          })
        : usersService.create({
            name,
            cpf,
            email,
            role: role as Exclude<Role, "SUPER_ADMIN">,
          }),
  });

  async function submit() {
    if (!name || !role || (!user && (!cpf || !email))) {
      toast.error("Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      await mutation.mutateAsync();
      toast.success(
        user ? "Usuário atualizado!" : "Usuário criado e convidado!",
      );
      await onSaved();
      onClose();
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Não foi possível salvar o usuário."),
      );
    }
  }

  return (
    <Modal
      open
      title={user ? "Editar usuário" : "Novo usuário"}
      onClose={onClose}
    >
      <div className="space-y-3">
        <Input
          name="name"
          placeholder="Nome *"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {!user && (
          <>
            <Input
              name="cpf"
              placeholder="CPF *"
              value={cpf}
              onChange={(event) => setCpf(event.target.value)}
            />
            <Input
              name="email"
              type="email"
              placeholder="E-mail *"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </>
        )}
        {user && (
          <Input name="email" placeholder="E-mail" value={email} disabled />
        )}
        <Select
          placeholder="Papel *"
          value={role}
          onChange={(value) => setRole(value as Role)}
          options={roles}
        />
        {user && (
          <Select
            placeholder="Status *"
            value={isActive ? "active" : "inactive"}
            onChange={(value) => setIsActive(value === "active")}
            options={[
              { value: "active", label: "Ativo" },
              { value: "inactive", label: "Inativo" },
            ]}
          />
        )}
        <Button
          type="button"
          className="w-full mt-6"
          isLoading={mutation.isPending}
          onClick={submit}
        >
          {user ? "Salvar" : "Criar e enviar convite"}
        </Button>
      </div>
    </Modal>
  );
}
