import { useState } from "react";
import { Star } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { publicPortalService } from "../../../../app/services/publicPortalService";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import { cn } from "../../../../app/utils/cn";
import { Button } from "../../../components/Button";
import { FormTextarea } from "../../../components/FormTextarea";

interface RatingFormProps {
  protocol: string;
}

export function RatingForm({ protocol }: RatingFormProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const queryClient = useQueryClient();

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () =>
      publicPortalService.rateServiceOrder({
        protocol,
        rating,
        comment: comment || undefined,
      }),
  });

  async function handleSubmit() {
    if (rating < 1) {
      toast.error("Selecione uma nota de 1 a 5 estrelas.");
      return;
    }

    try {
      await mutateAsync();

      queryClient.invalidateQueries({
        queryKey: ["public-service-orders", protocol],
      });
      toast.success("Obrigado pela sua avaliação!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao enviar a avaliação."));
    }
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
      <h2 className="font-semibold text-gray-800">Avalie o atendimento</h2>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setRating(value)}
            onMouseEnter={() => setHovered(value)}
            onMouseLeave={() => setHovered(0)}
            className="cursor-pointer"
            title={`${value} estrela(s)`}
          >
            <Star
              className={cn(
                "w-7 h-7 transition-colors",
                (hovered || rating) >= value
                  ? "fill-amber-400 text-amber-400"
                  : "text-gray-300",
              )}
            />
          </button>
        ))}
      </div>

      <FormTextarea
        name="comment"
        label="Comentário (opcional)"
        placeholder="Conte como foi o atendimento..."
        value={comment}
        onChange={(event) => setComment(event.target.value)}
      />

      <Button
        className="w-full"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Enviar avaliação
      </Button>
    </div>
  );
}
