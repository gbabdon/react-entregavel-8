const URL_BASE = "https://api.github.com";

// busca um usuário do GitHub. Devolve null se ele não existir (404)
export async function buscarUsuario(login) {
  const resposta = await fetch(URL_BASE + "/users/" + encodeURIComponent(login.trim()));

  if (resposta.status === 404) {
    return null;
  }

  // o fetch não dá erro sozinho em 403, 500 etc
  if (!resposta.ok) {
    throw new Error("Erro HTTP " + resposta.status);
  }

  return resposta.json();
}

// busca os repositórios mais recentes de um usuário
export async function buscarRepositorios(login) {
  const resposta = await fetch(
    URL_BASE + "/users/" + encodeURIComponent(login.trim()) + "/repos?sort=updated&per_page=12"
  );

  if (!resposta.ok) {
    throw new Error("Erro HTTP " + resposta.status);
  }

  return resposta.json();
}
