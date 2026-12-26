import { useQuery } from '@tanstack/react-query';
import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Profile } from '@shared/schema';

export default function Contact() {
  const { data: profile } = useQuery<Profile>({
    queryKey: ['/api/profile'],
  });

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: profile?.email || 'contato@portfolio.com',
      href: `mailto:${profile?.email || 'contato@portfolio.com'}`
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: profile?.phone || '+55 (11) 99999-9999',
      href: `tel:${profile?.phone?.replace(/\D/g, '') || ''}`
    },
    {
      icon: MapPin,
      label: 'Localização',
      value: profile?.location || 'São Paulo, Brasil',
      href: '#'
    }
  ];

  const socialLinks = [
    ...(profile?.githubUrl ? [{
      icon: Github,
      label: 'GitHub',
      href: profile.githubUrl,
      color: 'hover:text-foreground'
    }] : []),
    ...(profile?.linkedinUrl ? [{
      icon: Linkedin,
      label: 'LinkedIn',
      href: profile.linkedinUrl,
      color: 'hover:text-[#0A66C2]'
    }] : []),
    ...(profile?.email ? [{
      icon: Mail,
      label: 'Email',
      href: `mailto:${profile.email}`,
      color: 'hover:text-primary'
    }] : [])
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-contact-title">
          Vamos Conversar
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-6" />
        
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="text-contact-description">
          Estou sempre aberto a novos projetos e oportunidades. Entre em contato e vamos criar algo incrível juntos!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
              onClick={() => method.href !== '#' && window.open(method.href, '_blank', 'noopener,noreferrer')}
              data-testid={`card-contact-${method.label.toLowerCase()}`}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <method.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1" data-testid={`text-contact-label-${index}`}>
                    {method.label}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-contact-value-${index}`}>
                    {method.value}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {socialLinks.length > 0 && (
          <div className="text-center">
            <h3 className="font-semibold mb-6" data-testid="text-social-title">
              Me encontre também em
            </h3>
            <div className="flex gap-4 justify-center">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  size="icon"
                  variant="outline"
                  className={`hover-elevate transition-colors ${social.color}`}
                  onClick={() => window.open(social.href, '_blank', 'noopener,noreferrer')}
                  data-testid={`button-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
