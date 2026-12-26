import { useQuery } from '@tanstack/react-query';
import * as Icons from 'react-icons/si';
import { Card } from '@/components/ui/card';
import type { Skill } from '@shared/schema';

// Import custom PNG logos
import educatorSilverLogo from '@assets/MSC EDUCATOR SILVER_1760385014780.png';
import javaLogo from '@assets/java_ofc_1760386158153.png';
import sharepointLogo from '@assets/Microsoft_Office_SharePoint__1760385669208.png';
import powerAutomateLogo from '@assets/Microsoft_Power_Automate_1760385669209.png';
import ms900Logo from '@assets/MS900_1760385669209.png';
import powerAppsLogo from '@assets/Powerapps_1760385669209.png';
import powerShellLogo from '@assets/PowerShell_1760385669209.png';
import csharpLogo from '@assets/Csharp_Logo_1760385739812.png';

// Main programming languages - EXACTLY like reference image
const mainLanguages = [
  { name: 'Java', icon: 'SiCoffeescript', color: '#f89820', level: 8 },
  { name: 'C', icon: 'SiC', color: '#A8B9CC', level: 7 },
  { name: 'C++', icon: 'SiCplusplus', color: '#00599C', level: 7 },
  { name: 'PL/SQL', icon: 'SiOracle', color: '#F80000', level: 6 },
  { name: 'HTML', icon: 'SiHtml5', color: '#E34F26', level: 9 },
  { name: 'PHP', icon: 'SiPhp', color: '#777BB4', level: 7 },
  { name: 'C#', icon: 'SiCsharp', color: '#239120', level: 7 },
  { name: 'React', icon: 'SiReact', color: '#61DAFB', level: 8 },
];

const customLogos: Record<string, string> = {
  'Microsoft Educator': educatorSilverLogo,
  'Java': javaLogo,
  'SharePoint': sharepointLogo,
  'Power Automate': powerAutomateLogo,
  'MS-900': ms900Logo,
  'Power Apps': powerAppsLogo,
  'PowerShell': powerShellLogo,
  'C#': csharpLogo,
};

const iconColors: Record<string, string> = {
  SiReact: 'text-[#61DAFB]',
  SiNodedotjs: 'text-[#339933]',
  SiTypescript: 'text-[#3178C6]',
  SiJavascript: 'text-[#F7DF1E]',
  SiTailwindcss: 'text-[#06B6D4]',
  SiMongodb: 'text-[#47A248]',
  SiPostgresql: 'text-[#4169E1]',
  SiGit: 'text-[#F05032]',
  SiHtml5: 'text-[#E34F26]',
  SiCss3: 'text-[#1572B6]',
  SiPhp: 'text-[#777BB4]',
  SiC: 'text-[#A8B9CC]',
  SiCplusplus: 'text-[#00599C]',
  SiGoogle: 'text-[#4285F4]',
  SiMysql: 'text-[#4479A1]',
  SiOracle: 'text-[#F80000]',
};

export default function Skills() {
  const { data: skills, isLoading } = useQuery<Skill[]>({
    queryKey: ['/api/skills'],
  });

  if (isLoading) {
    return (
      <section id="skills" className="py-16 md:py-24 bg-card/30">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Habilidades
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="p-6 flex flex-col items-center justify-center gap-4 h-32 animate-pulse">
                <div className="h-12 w-12 bg-muted rounded" />
                <div className="h-4 w-20 bg-muted rounded" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-16 md:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-skills-title">
          Minhas Habilidades
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-16" />

        {/* Main Languages Progress - EXACTLY like reference */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-8 max-w-4xl mx-auto">
            {mainLanguages.map((lang) => {
              const IconComponent = (Icons as any)[lang.icon] || Icons.SiReact;
              const totalDots = 10;
              const isJava = lang.name === 'Java';
              
              return (
                <div 
                  key={lang.name}
                  className="flex items-center gap-6"
                  data-testid={`skill-progress-${lang.name.toLowerCase()}`}
                >
                  {/* Icon with circular glowing border */}
                  <div 
                    className="relative flex items-center justify-center w-14 h-14 rounded-full"
                    style={{
                      border: `2px solid ${lang.color}`,
                      boxShadow: `0 0 20px ${lang.color}40, 0 0 40px ${lang.color}20`,
                    }}
                  >
                    {isJava ? (
                      <img 
                        src={javaLogo} 
                        alt="Java"
                        className="h-7 w-7 object-contain"
                      />
                    ) : (
                      <IconComponent 
                        className="h-7 w-7" 
                        style={{ color: lang.color }}
                      />
                    )}
                  </div>
                  
                  {/* Progress dots in technology color */}
                  <div className="flex gap-2.5">
                    {Array.from({ length: totalDots }).map((_, i) => (
                      <div
                        key={i}
                        className="h-3 w-3 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: i < lang.level ? lang.color : 'rgba(100, 100, 100, 0.3)',
                          boxShadow: i < lang.level ? `0 0 8px ${lang.color}80` : 'none',
                        }}
                        data-testid={`dot-${lang.name.toLowerCase()}-${i}`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Other Skills Grid */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8 bg-gradient-to-r from-primary to-[#e935c1] bg-clip-text text-transparent">
            Outras Tecnologias
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills?.map((skill) => {
              const customLogo = customLogos[skill.name];
              const IconComponent = (Icons as any)[skill.iconName] || Icons.SiReact;
              const color = iconColors[skill.iconName] || 'text-primary';
              
              return (
                <Card
                  key={skill.id}
                  className="p-6 flex flex-col items-center justify-center gap-4 hover-elevate active-elevate-2 transition-all duration-300 group"
                  data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {customLogo ? (
                    <img 
                      src={customLogo} 
                      alt={skill.name}
                      className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <IconComponent className={`h-12 w-12 ${color} transition-transform duration-300 group-hover:scale-110`} />
                  )}
                  <span className="font-medium text-center" data-testid={`text-skill-${skill.name.toLowerCase().replace(/\s/g, '-')}`}>
                    {skill.name}
                  </span>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
