import { PlusIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { Spinner } from "../../components/Spinner";
import { SquarePenIcon } from "../../components/icons/SquarePenIcon";
import { TrashIcon } from "../../components/icons/TrashIcon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/Table";
import { AssetKindBadge } from "../Assets/components/AssetBadges";
import { cn } from "../../../app/utils/cn";
import { AssetCategoryFormModal } from "./components/AssetCategoryFormModal";
import { DeleteAssetCategoryModal } from "./modals/DeleteAssetCategoryModal";
import { useAssetCategoriesPageController } from "./useAssetCategoriesPageController";

export function AssetCategoriesPage() {
  const {
    categories,
    isLoading,
    isFormModalOpen,
    categoryBeingEdited,
    categoryBeingDeleted,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
  } = useAssetCategoriesPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Categorias de Ativos
        </h1>

        <Button
          type="button"
          onClick={handleOpenCreateModal}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Nova categoria</span>
          </div>
        </Button>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium whitespace-normal">
                  {category.name}
                </TableCell>
                <TableCell>
                  <AssetKindBadge kind={category.kind} />
                </TableCell>
                <TableCell className="whitespace-normal text-gray-600">
                  {category.description || "-"}
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "text-xs font-semibold",
                      category.isActive === false
                        ? "text-red-600"
                        : "text-green-600",
                    )}
                  >
                    {category.isActive === false ? "Inativa" : "Ativa"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(category)}
                      className="cursor-pointer"
                    >
                      <SquarePenIcon className="text-[#00786f]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenDeleteModal(category)}
                      className="cursor-pointer"
                    >
                      <TrashIcon className="w-6 h-6 text-[#c92a2a]" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {isLoading && (
          <div className="w-full py-6 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && categories.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhuma categoria cadastrada.
          </p>
        )}
      </div>

      {isFormModalOpen && (
        <AssetCategoryFormModal
          key={categoryBeingEdited?.id ?? "new"}
          onClose={handleCloseFormModal}
          category={categoryBeingEdited}
        />
      )}

      {categoryBeingDeleted && (
        <DeleteAssetCategoryModal
          category={categoryBeingDeleted}
          onClose={handleCloseDeleteModal}
        />
      )}
    </div>
  );
}
