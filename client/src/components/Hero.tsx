import { useQuery } from "@tanstack/react-query";
import {
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import bryanImage from "@assets/Bryan_1759869612008.png";
import {
  SiCplusplus,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiPhp,
} from "react-icons/si";
import type { Profile } from "@shared/schema";

export default function Hero() {
  const { data: profile } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const handleDownloadCV = () => {
    if (profile?.cvUrl) {
      window.open(profile.cvUrl, "_blank", "noopener,noreferrer");
    } else {
      console.log("CV não disponível");
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background gradient effect - purple glow on right side */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#390B48]/40 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold"
              data-testid="text-hero-title"
            >
              {profile?.name || "Bryan Paim"}
            </h1>

            <p
              className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-primary to-[#e935c1] bg-clip-text text-transparent"
              data-testid="text-hero-subtitle"
            >
              {profile?.title || "Game Developer"}
            </p>

            <p
              className="text-muted-foreground text-lg max-w-xl"
              data-testid="text-hero-description"
            >
              {profile?.description ||
                "Criando e proporcionando conhecimento a todos com mods, jogos e scripts fáceis de uso do dia a dia :)"}
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button
                onClick={handleDownloadCV}
                className="neon-button bg-gradient-to-r from-primary to-[#e935c1] px-8 py-6 text-base font-semibold"
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-5 w-5" />
                Baixar Currículo
              </Button>

              <div className="flex gap-3">
                {profile?.githubUrl && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="neon-icon-button rounded-full bg-background/40 backdrop-blur-md"
                    onClick={() => window.open(profile.githubUrl!, "_blank", "noopener,noreferrer")}
                    data-testid="button-social-github"
                  >
                    <Github className="h-5 w-5" />
                  </Button>
                )}
                {profile?.linkedinUrl && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="neon-icon-button rounded-full bg-background/40 backdrop-blur-md"
                    onClick={() => window.open(profile.linkedinUrl!, "_blank", "noopener,noreferrer")}
                    data-testid="button-social-linkedin"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Button>
                )}
                {profile?.email && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="neon-icon-button rounded-full bg-background/40 backdrop-blur-md"
                    onClick={() =>
                      (window.location.href = `mailto:${profile.email}`)
                    }
                    data-testid="button-social-email"
                  >
                    <Mail className="h-5 w-5" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Right side - Photo with floating icons */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect behind photo */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-[#e935c1]/30 rounded-full blur-3xl" />

              {/* Main photo */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden ring-4 ring-primary/30 ring-offset-4 ring-offset-background">
                <img
                  src={bryanImage}
                  alt="Bryan"
                  className="w-full h-full object-cover"
                  data-testid="img-profile"
                />
              </div>

              {/* Floating tech icons */}
              {/* HTML5 - top right */}
              <div
                className="absolute -top-4 right-12 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "0.5s" }}
                data-testid="icon-tech-html"
              >
                <SiHtml5 className="h-7 w-7 text-[#e34c26]" />
              </div>

              {/* C++ - left middle */}
              <div
                className="absolute top-20 -left-6 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "1s" }}
                data-testid="icon-tech-cpp"
              >
                <SiCplusplus className="h-7 w-7 text-[#00599c]" />
              </div>

              {/* JavaScript - left bottom */}
              <div
                className="absolute bottom-24 -left-4 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "2s" }}
                data-testid="icon-tech-js"
              >
                <SiJavascript className="h-7 w-7 text-[#f7df1e]" />
              </div>

              {/* SQL - bottom right */}
              <div
                className="absolute bottom-20 -right-6 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "3s" }}
                data-testid="icon-tech-sql"
              >
                <SiMysql className="h-7 w-7 text-[#00758f]" />
              </div>

              {/* PHP - right top */}
              <div
                className="absolute top-1/4 right-4 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "4.5s" }}
                data-testid="icon-tech-php"
              >
                <SiPhp className="h-7 w-7 text-[#777bb4]" />
              </div>

              {/* CSS3 - bottom left */}
              <div
                className="absolute bottom-8 left-8 bg-background/80 backdrop-blur-md p-3 rounded-full border border-primary/30 floating-icon"
                style={{ animationDelay: "5s" }}
                data-testid="icon-tech-css"
              >
                <SiCss3 className="h-7 w-7 text-[#264de4]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
