import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { buscarUsuario, buscarRepositorios } from "../services/api";
import Card from "../components/Card";

export default function Usuario() {
  const { login } = useParams();
  const [usuario, setUsuario] = useState(null);
  const [repos, setRepos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    async function carregar() {
      setCarregando(true);
      setErro("");
      setNaoEncontrado(false);
      setUsuario(null);
      setRepos([]);

      try {
        const dadosUsuario = await buscarUsuario(login);
        if (dadosUsuario === null) {
          setNaoEncontrado(true);
          return;
        }
        const dadosRepos = await buscarRepositorios(login);
        setUsuario(dadosUsuario);
        setRepos(dadosRepos);
      } catch {
        setErro("Não foi possível carregar os dados. Tente de novo.");
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, [login]);

  return (
    <div>
      <Link to="/buscar" className="text-blue-600 dark:text-blue-400 hover:underline">
        ← Voltar para a busca
      </Link>

      {carregando && <p className="mt-4">Carregando...</p>}
      {erro && <p className="mt-4 text-red-500">{erro}</p>}
      {naoEncontrado && <p className="mt-4">Usuário "{login}" não encontrado.</p>}

      {usuario && (
        <div className="mt-4">
          <Card>
            <div className="flex items-center gap-4">
              <img
                src={usuario.avatar_url}
                alt={usuario.login}
                className="w-24 h-24 rounded-full"
              />
              <div>
                <h1 className="text-2xl font-bold">{usuario.name || usuario.login}</h1>
                <p className="text-gray-500 dark:text-gray-400">@{usuario.login}</p>
              </div>
            </div>
            <p className="my-3">{usuario.bio || "Sem bio."}</p>
            <p>
              {usuario.public_repos} repositórios - {usuario.followers} seguidores -{" "}
              {usuario.following} seguindo
            </p>
          </Card>

          <h2 className="text-xl font-bold mt-6 mb-3">Repositórios recentes</h2>

          {repos.length === 0 ? (
            <p>Nenhum repositório público.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {repos.map((repo) => (
                <Card key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {repo.name}
                  </a>
                  <p className="text-sm my-2">{repo.description || "Sem descrição."}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {repo.language || "Sem linguagem"} - {repo.stargazers_count} estrelas
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
