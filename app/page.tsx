import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"
import { QuoteForm } from "@/components/quote-form"
import { Portfolio } from "@/components/portfolio"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <ProductCatalog />
      <Portfolio />
      <QuoteForm />
      <Footer />
    </main>
  )
}
