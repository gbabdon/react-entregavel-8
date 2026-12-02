import { useState } from "react";
import { Link } from "react-router-dom";
import { buscarUsuario } from "../services/api";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Buscar() {
  const [busca, setBusca] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    if (busca.trim() === "") return;

    setCarregando(true);
    setErro("");
    setNaoEncontrado(false);
    setUsuario(null);

    try {
      const dados = await buscarUsuario(busca);
      if (dados === null) {
        setNaoEncontrado(true);
      } else {
        setUsuario(dados);
      }
    } catch {
      setErro("Não foi possível buscar os dados. Tente de novo.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Buscar perfil</h1>

      <form onSubmit={enviar} className="flex gap-2 mb-6">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex: octocat"
          className="flex-1 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded px-3 py-2"
        />
        <Button type="submit" disabled={carregando}>
          Buscar
        </Button>
      </form>

      {carregando && <p>Buscando...</p>}
      {erro && <p className="text-red-500">{erro}</p>}
      {naoEncontrado && <p>Usuário não encontrado.</p>}

      {usuario && (
        <Card>
          <div className="flex items-center gap-4">
            <img
              src={usuario.avatar_url}
              alt={usuario.login}
              className="w-20 h-20 rounded-full"
            />
            <div>
              <h2 className="text-xl font-bold">{usuario.name || usuario.login}</h2>
              <p className="text-gray-500 dark:text-gray-400">@{usuario.login}</p>
            </div>
          </div>
          <p className="my-3">{usuario.bio || "Sem bio."}</p>
          <p>
            {usuario.public_repos} repositórios - {usuario.followers} seguidores
          </p>
          <Link
            to={"/usuario/" + usuario.login}
            className="inline-block mt-4 text-blue-600 dark:text-blue-400 hover:underline"
          >
            Ver repositórios →
          </Link>
        </Card>
      )}
    </div>
  );
}
