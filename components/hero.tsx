import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-blue-900 text-primary-foreground">
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            Personalização profissional desde 2010
          </div>

          <h1 className="mb-6 text-balance font-bold text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Uniformes personalizados que representam sua marca
          </h1>

          <p className="mb-10 text-balance text-lg text-blue-100 sm:text-xl">
            Camisas, uniformes esportivos, bonés e vestuário corporativo com qualidade profissional e entrega garantida.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base font-semibold"
              asChild
            >
              <Link href="#orcamento">
                Solicitar orçamento
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 text-base font-semibold"
              asChild
            >
              <a href="https://wa.me/5562999914070" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                (62) 99991-4070
              </a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/20 pt-8">
            <div>
              <div className="text-3xl font-bold text-secondary">15+</div>
              <div className="mt-1 text-sm text-blue-100">Anos de experiência</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">5000+</div>
              <div className="mt-1 text-sm text-blue-100">Clientes atendidos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">100%</div>
              <div className="mt-1 text-sm text-blue-100">Personalizado</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
