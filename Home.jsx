import { Link } from "react-router-dom";
import Card from "../components/Card";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Bem-vindo ao GitHub Explorer</h1>
      <Card>
        <p className="mb-4">
          Aqui você pode buscar perfis do GitHub e ver foto, bio, repositórios e
          seguidores.
        </p>
        <Link
          to="/buscar"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Buscar um perfil
        </Link>
      </Card>
    </div>
  );
}
