import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Eye, Target, Lock, AlertTriangle } from "lucide-react"

export function FeatureSection() {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Escaneo Avanzado",
      description: "Tecnología Nmap integrada para detección precisa de servicios y vulnerabilidades en tiempo real.",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Análisis Rápido",
      description: "Resultados instantáneos con identificación de más de 1000 servicios y tecnologías conocidas.",
    },
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: "Monitoreo Continuo",
      description: "Seguimiento en tiempo real de cambios en la superficie de ataque de tu infraestructura.",
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Detección Precisa",
      description: "Fingerprinting avanzado para identificar versiones exactas y configuraciones de servicios.",
    },
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: "Evaluación de Riesgos",
      description: "Análisis automático de riesgos con recomendaciones específicas de mitigación.",
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-primary" />,
      title: "Alertas Inteligentes",
      description: "Notificaciones proactivas sobre servicios críticos y configuraciones inseguras.",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Capacidades Profesionales de Ciberseguridad
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Herramientas avanzadas de reconocimiento y análisis de vulnerabilidades utilizadas por profesionales de
            seguridad en todo el mundo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/80 backdrop-blur-sm border-border/30 hover:bg-card/90 transition-all duration-300"
            >
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
