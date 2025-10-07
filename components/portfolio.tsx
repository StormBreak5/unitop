export function Portfolio() {
  const works = [
    {
      image: "/placeholder.png",
      title: "Uniformes Esportivos",
      category: "Futebol",
    },
    {
      image: "/placeholder.png",
      title: "Abadás Personalizados",
      category: "Eventos",
    },
    {
      image: "/placeholder.png",
      title: "Camisas de Pesca",
      category: "Esporte",
    },
    {
      image: "/placeholder.png",
      title: "Bonés Personalizados",
      category: "Acessórios",
    },
  ]

  return (
    <section className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance font-bold text-4xl sm:text-5xl">Trabalhos realizados</h2>
          <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
            Confira alguns dos projetos que já desenvolvemos para nossos clientes
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {works.map((work, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-card shadow-md transition-all hover:shadow-2xl"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={work.image || "/placeholder.svg"}
                  alt={work.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-full p-6 transition-transform group-hover:translate-y-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary">{work.category}</div>
                <h3 className="mt-1 font-bold text-lg text-white">{work.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
