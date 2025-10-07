"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send } from "lucide-react"

export function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    productType: "",
    quantity: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const message = `
*Novo Orçamento - Unitop*

*Nome:* ${formData.name}
*Telefone:* ${formData.phone}
*Email:* ${formData.email}
*Produto:* ${formData.productType}
*Quantidade:* ${formData.quantity}

*Descrição:*
${formData.description}
    `.trim()

    const whatsappUrl = `https://wa.me/5562999914070?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="orcamento" className="py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance font-bold text-4xl sm:text-5xl">Solicite seu orçamento</h2>
          <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
            Preencha o formulário e receba uma proposta personalizada em até 24 horas
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Informações do pedido</CardTitle>
            <CardDescription>Quanto mais detalhes você fornecer, mais preciso será o orçamento</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Seu nome"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="productType">Tipo de produto *</Label>
                  <Select
                    required
                    value={formData.productType}
                    onValueChange={(value) => setFormData({ ...formData, productType: value })}
                  >
                    <SelectTrigger id="productType">
                      <SelectValue placeholder="Selecione o produto" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="uniformes-esportivos">Uniformes Esportivos</SelectItem>
                      <SelectItem value="abadas">Abadás Personalizados</SelectItem>
                      <SelectItem value="bones">Bonés e Acessórios</SelectItem>
                      <SelectItem value="uniformes-corporativos">Uniformes Corporativos</SelectItem>
                      <SelectItem value="outros">Outros</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantidade aproximada *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    required
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="Ex: 50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição do projeto *</Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva seu projeto: cores desejadas, logos, números, prazo de entrega, etc."
                  rows={5}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold"
              >
                <Send className="mr-2 h-5 w-5" />
                Enviar orçamento via WhatsApp
              </Button>

              <p className="text-center text-muted-foreground text-sm">
                Ao enviar, você será redirecionado para o WhatsApp
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
