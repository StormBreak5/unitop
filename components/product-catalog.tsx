import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shirt, Users, Crown, Briefcase } from "lucide-react"

const products = [
  {
    icon: Shirt,
    title: "Uniformes Esportivos",
    description: "Camisas, shorts e conjuntos completos para times e atletas",
    features: ["Sublimação total", "Tecido dry-fit", "Números e nomes", "Logos e patrocínios"],
    image: "/placeholder.png",
  },
  {
    icon: Crown,
    title: "Abadás Personalizados",
    description: "Perfeitos para eventos, festas e carnaval",
    features: ["Design exclusivo", "Cores vibrantes", "Estampas criativas", "Pedido mínimo flexível"],
    image: "/placeholder.png",
  },
  {
    icon: Users,
    title: "Bonés e Acessórios",
    description: "Bonés personalizados com bordado ou estampa",
    features: ["Bordado 3D", "Silk screen", "Várias cores", "Qualidade premium"],
    image: "/placeholder.png",
  },
  {
    icon: Briefcase,
    title: "Uniformes Corporativos",
    description: "Vestuário profissional para empresas e equipes",
    features: ["Camisas polo", "Camisetas", "Jalecos", "Aventais"],
    image: "/placeholder.png",
  },
]

export function ProductCatalog() {
  return (
    <section id="produtos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance font-bold text-4xl sm:text-5xl">Nossos produtos</h2>
          <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
            Soluções completas em confecção personalizada para todos os segmentos
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-xl">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <product.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{product.title}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2 text-sm">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="mt-6 w-full bg-transparent" variant="outline" asChild>
                  <a href="#orcamento">Solicitar orçamento</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
