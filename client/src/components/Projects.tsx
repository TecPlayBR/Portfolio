import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Github, Rocket, Code2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@shared/schema';

export default function Projects() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  if (isLoading) {
    return (
      <section id="projects" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Projetos
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="overflow-hidden animate-pulse">
                <div className="aspect-video bg-muted" />
                <div className="p-6 space-y-3">
                  <div className="h-6 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Empty state when no projects
  if (!projects || projects.length === 0) {
    return (
      <section id="projects" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-projects-title">
            Projetos
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />
          
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative bg-gradient-to-br from-primary/10 to-[#e935c1]/10 p-8 rounded-2xl border border-primary/20">
                <Rocket className="h-16 w-16 text-primary" />
              </div>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-[#e935c1] bg-clip-text text-transparent" data-testid="text-projects-coming-soon">
              Novos Projetos em Desenvolvimento
            </h3>
            
            <p className="text-muted-foreground text-center max-w-md mb-8" data-testid="text-projects-description">
              Estou trabalhando em projetos incríveis que estarão disponíveis em breve. 
              Fique atento para novidades!
            </p>
            
            <div className="flex gap-4 flex-wrap justify-center">
              <Card className="p-4 flex items-center gap-3 hover-elevate transition-all">
                <Code2 className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Em Desenvolvimento</span>
              </Card>
              <Card className="p-4 flex items-center gap-3 hover-elevate transition-all">
                <Rocket className="h-5 w-5 text-[#e935c1]" />
                <span className="text-sm font-medium">Em Breve</span>
              </Card>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-projects-title">
          Projetos
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project, index) => (
            <Card
              key={project.id}
              className="overflow-hidden group hover-elevate transition-all duration-300"
              data-testid={`card-project-${index}`}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  data-testid={`img-project-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2">
                  {project.liveUrl && (
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={() => window.open(project.liveUrl!, '_blank', 'noopener,noreferrer')}
                      data-testid={`button-view-project-${index}`}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Ver Projeto
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={() => window.open(project.githubUrl!, '_blank', 'noopener,noreferrer')}
                      data-testid={`button-github-project-${index}`}
                    >
                      <Github className="h-4 w-4 mr-2" />
                      GitHub
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4" data-testid={`text-project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="secondary"
                      className="text-xs"
                      data-testid={`badge-project-tag-${index}-${tagIndex}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
