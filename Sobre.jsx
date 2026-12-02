import Card from "../components/Card";

export default function Sobre() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Sobre</h1>
      <Card>
        <p className="mb-3">
          Projeto final da disciplina de React. Os dados vêm da API pública do
          GitHub.
        </p>
        <p>Feito com React, React Router e Tailwind CSS.</p>
      </Card>
    </div>
  );
}
