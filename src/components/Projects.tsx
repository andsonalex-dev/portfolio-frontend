import { getRepos } from '@/services/github';
import ProjectsClient from './ProjectsClient';

type Repo = {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  homepage?: string;
  topics?: string[];
}

const Projects = async () => {
  let repos: Repo[] = [];
  
  try {
    const allRepos: Repo[] = await getRepos('andsonalex-dev');
    
    // Filtrar repositórios: remover forks e pegar os 6 mais recentes
    repos = allRepos
      .filter(repo => !repo.name.includes('fork'))
      .slice(0, 6);
  } catch (error) {
    console.error('Erro ao carregar repositórios:', error);
    repos = [];
  }

  // Transformar os dados do GitHub no formato do componente
  const projects = repos.map(repo => ({
    id: repo.id,
    title: repo.name,
    description: repo.description || 'Sem descrição disponível',
    technologies: repo.topics || [repo.language].filter(Boolean),
    github: repo.html_url,
    demo: repo.homepage || undefined,
  }));

  return <ProjectsClient projects={projects} />;
};

export default Projects;
