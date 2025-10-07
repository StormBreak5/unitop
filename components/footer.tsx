import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 font-bold text-lg">Unitop Sport Wear</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Confecção de uniformes e vestuário personalizado com qualidade e compromisso desde 2010.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Produtos</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>
                <a href="#produtos" className="hover:text-foreground transition-colors">
                  Uniformes Esportivos
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-foreground transition-colors">
                  Abadás
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-foreground transition-colors">
                  Bonés
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-foreground transition-colors">
                  Uniformes Corporativos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Contato</h4>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <a href="tel:+5562999914070" className="hover:text-foreground transition-colors">
                  (62) 99991-4070
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <a href="mailto:contato@unitop.com.br" className="hover:text-foreground transition-colors">
                  contato@unitop.com.br
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Goiânia, GO</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Unitop Sport Wear. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
