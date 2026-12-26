export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © {currentYear} Portfolio. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground" data-testid="text-footer-message">
            Feito com <span className="text-primary">♥</span> usando React e Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
