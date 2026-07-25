import { useState } from "react";
import { ArrowLeft, SearchIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";

export function PortalTrack() {
  const navigate = useNavigate();
  const [protocol, setProtocol] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = protocol.trim();
    if (trimmed) navigate(`/portal/protocolo/${trimmed}`);
  }

  return (
    <div className="max-w-md mx-auto">
      <Link
        to="/portal"
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar ao catálogo
      </Link>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 shadow-sm space-y-4"
      >
        <div className="text-center space-y-1">
          <h1 className="text-lg font-semibold text-gray-800">
            Acompanhar solicitação
          </h1>
          <p className="text-sm text-gray-500">
            Digite o protocolo que você recebeu ao fazer a solicitação.
          </p>
        </div>

        <Input
          name="protocol"
          placeholder="Protocolo"
          value={protocol}
          onChange={(event) => setProtocol(event.target.value)}
        />

        <Button className="w-full" type="submit" disabled={!protocol.trim()}>
          <div className="flex items-center justify-center gap-1">
            <SearchIcon className="w-4 h-4" />
            <span>Acompanhar</span>
          </div>
        </Button>
      </form>
    </div>
  );
}
