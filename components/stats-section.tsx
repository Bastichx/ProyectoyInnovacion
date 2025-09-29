import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    {
      number: "1000+",
      label: "Servicios Detectados",
      description: "Base de datos completa de servicios y tecnologías",
    },
    {
      number: "99.9%",
      label: "Precisión",
      description: "Detección precisa con técnicas de fingerprinting avanzadas",
    },
    {
      number: "<2s",
      label: "Tiempo de Respuesta",
      description: "Análisis ultrarrápido de puertos y servicios",
    },
    {
      number: "24/7",
      label: "Disponibilidad",
      description: "Plataforma siempre disponible para análisis críticos",
    },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Rendimiento de Nivel Empresarial
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Estadísticas que demuestran la confiabilidad y eficiencia de nuestra plataforma de análisis de seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/80 backdrop-blur-sm border-border/30 text-center">
              <CardContent className="pt-8 pb-6">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-foreground mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
