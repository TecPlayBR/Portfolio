import { Card } from '@/components/ui/card';
import { Award } from 'lucide-react';
import educatorSilver from '@assets/MSC EDUCATOR SILVER_1760385014780.png';

const certifications = [
  {
    title: 'Microsoft Advanced Educator',
    image: educatorSilver,
    level: 'Silver',
    description: 'Certificação Microsoft Educator conquistada com dedicação',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Award className="h-8 w-8 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold text-center" data-testid="text-certifications-title">
            Certificações Microsoft
          </h2>
        </div>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-[#e935c1] mx-auto mb-12" />

        <div className="flex justify-center mb-8">
          {certifications.map((cert) => (
            <Card
              key={cert.title}
              className="p-8 flex flex-col items-center text-center gap-6 hover-elevate active-elevate-2 transition-all duration-300 max-w-sm"
              data-testid={`card-certification-${cert.level.toLowerCase()}`}
            >
              <div className="relative w-40 h-40">
                <img 
                  src={cert.image} 
                  alt={cert.title}
                  className="w-full h-full object-contain"
                  data-testid={`img-certification-${cert.level.toLowerCase()}`}
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg" data-testid={`text-certification-title-${cert.level.toLowerCase()}`}>
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-certification-description-${cert.level.toLowerCase()}`}>
                  {cert.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="inline-block p-6" data-testid="card-certification-ms900">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold mb-1" data-testid="text-certification-ms900-title">Certificação MS-900</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-certification-ms900-description">Microsoft 365 Fundamentals</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
