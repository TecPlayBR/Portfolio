import { useQuery } from '@tanstack/react-query';
import { Code2, GraduationCap, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Profile } from '@shared/schema';

const highlights = [
  {
    icon: Code2,
    title: 'Código Limpo',
    description: 'Escrevo código limpo, escalável e bem documentado seguindo as melhores práticas.'
  },
  {
    icon: GraduationCap,
    title: 'Instrutor',
    description: 'Consigo repassar e ensinar a didática aprendida, aperfeiçoando pessoas que desejam aprender e não sabem por onde começar.'
  },
  {
    icon: Users,
    title: 'Colaboração',
    description: 'Trabalho bem em equipe, comunicando ideias de forma clara e efetiva.'
  }
];

export default function About() {
  const { data: profile } = useQuery<Profile>({
    queryKey: ['/api/profile'],
  });

  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-about-title">
          Sobre Mim
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <p className="text-muted-foreground whitespace-pre-line" data-testid="text-about-description">
              {profile?.aboutText || 'Carregando...'}
            </p>
          </div>

          <div className="space-y-6">
            {highlights.map((item, index) => (
              <Card 
                key={index} 
                className="neon-card p-6"
                data-testid={`card-highlight-${index}`}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg bg-gradient-to-r from-primary to-[#e935c1] bg-clip-text text-transparent mb-1" data-testid={`text-highlight-title-${index}`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-highlight-description-${index}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
