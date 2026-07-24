import { Eye } from "lucide-react";
import type { Asset } from "../../../../app/entities/Asset";
import { Button } from "../../../components/Button";
import { Spinner } from "../../../components/Spinner";
import { SquarePenIcon } from "../../../components/icons/SquarePenIcon";
import { TrashIcon } from "../../../components/icons/TrashIcon";
import { ChevronRightIcon } from "../../../components/icons/ChevronRightIcon";
import { ChevronsRightIcon } from "../../../components/icons/ChevronsRightIcon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/Table";
import { AssetKindBadge, AssetStatusBadge } from "./AssetBadges";

interface AssetsListProps {
  assets: Asset[];
  isLoading: boolean;
  totalCount: number | undefined;
  page: number;
  limit: number;
  totalPages: number;
  onGoToFirstPage(): void;
  onGoToPreviousPage(): void;
  onGoToNextPage(): void;
  onGoToLastPage(): void;
  onView(asset: Asset): void;
  onEdit(asset: Asset): void;
  onDelete(asset: Asset): void;
}

export function AssetsList({
  assets,
  isLoading,
  totalCount,
  page,
  limit,
  totalPages,
  onGoToFirstPage,
  onGoToPreviousPage,
  onGoToNextPage,
  onGoToLastPage,
  onView,
  onEdit,
  onDelete,
}: AssetsListProps) {
  return (
    <>
      <div className="bg-[#f1f3f5] rounded-2xl w-full pb-4 px-4">
        {/* Desktop: tabela completa */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell className="font-medium">{asset.code}</TableCell>
                  <TableCell>{asset.name}</TableCell>
                  <TableCell>
                    <AssetKindBadge kind={asset.kind} />
                  </TableCell>
                  <TableCell>{asset.category?.name ?? "-"}</TableCell>
                  <TableCell>
                    <AssetStatusBadge status={asset.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onView(asset)}
                        className="cursor-pointer"
                      >
                        <Eye className="w-5 h-5 text-gray-700" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(asset)}
                        className="cursor-pointer"
                      >
                        <SquarePenIcon className="text-[#00786f]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(asset)}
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
        </div>

        {/* Mobile: cards empilhados */}
        <div className="md:hidden space-y-3 pt-3">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="bg-white rounded-xl p-4 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-800">{asset.name}</p>
                  <p className="text-sm text-gray-500">{asset.code}</p>
                </div>

                <AssetStatusBadge status={asset.status} />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <AssetKindBadge kind={asset.kind} />

                <span className="text-sm text-gray-600">
                  {asset.category?.name ?? "Sem categoria"}
                </span>
              </div>

              <div className="flex items-center gap-4 pt-2 border-t border-gray-100 mt-2">
                <button
                  type="button"
                  onClick={() => onView(asset)}
                  className="cursor-pointer flex items-center gap-1 text-gray-700 text-sm"
                >
                  <Eye className="w-4 h-4" /> Ver
                </button>

                <button
                  type="button"
                  onClick={() => onEdit(asset)}
                  className="cursor-pointer flex items-center gap-1 text-[#00786f] text-sm"
                >
                  <SquarePenIcon className="w-4 h-4" /> Editar
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(asset)}
                  className="cursor-pointer flex items-center gap-1 text-[#c92a2a] text-sm"
                >
                  <TrashIcon className="w-4 h-4" /> Excluir
                </button>
              </div>
            </div>
          ))}
        </div>

        {isLoading && (
          <div className="w-full py-6 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && assets.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhum ativo encontrado.
          </p>
        )}
      </div>

      {totalCount !== undefined && totalCount > limit && (
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 mt-4">
          <Button
            onClick={onGoToFirstPage}
            disabled={page === 1}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <ChevronsRightIcon className="rotate-180" />
              <span>Primeira página</span>
            </div>
          </Button>

          <Button
            onClick={onGoToPreviousPage}
            disabled={page === 1}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <ChevronRightIcon className="rotate-180" />
              <span>Página anterior</span>
            </div>
          </Button>

          <span className="flex items-center font-semibold border border-slate-700 p-1 rounded-md">
            Página {page} de {totalPages}
          </span>

          <Button
            onClick={onGoToNextPage}
            disabled={page === totalPages}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <span>Próxima página</span>
              <ChevronRightIcon />
            </div>
          </Button>

          <Button
            onClick={onGoToLastPage}
            disabled={page === totalPages}
            className="px-4 py-2 rounded disabled:opacity-50 transition-all"
          >
            <div className="flex items-center justify-center gap-1">
              <span>Última página</span>
              <ChevronsRightIcon />
            </div>
          </Button>
        </div>
      )}
    </>
  );
}
