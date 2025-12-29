export async function getRepos(username: string) {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`,
    {
      next: { 
        revalidate: 3600 // Revalida a cada 1 hora
      }
    }
  )

  if (!res.ok) {
    throw new Error('Erro ao buscar repositórios')
  }

  return res.json()
}
