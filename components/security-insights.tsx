import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, CheckCircle } from "lucide-react"

export function SecurityInsights() {
  const insights = [
    {
      title: "Tendencias de Amenazas",
      description: "Servicios más vulnerables detectados esta semana",
      icon: <TrendingUp className="w-5 h-5 text-primary" />,
      items: [
        { name: "Telnet (Puerto 23)", risk: "high", count: "847 detecciones" },
        { name: "FTP sin cifrado (Puerto 21)", risk: "high", count: "623 detecciones" },
        { name: "HTTP sin HTTPS (Puerto 80)", risk: "medium", count: "1,234 detecciones" },
        { name: "SSH versiones antiguas", risk: "medium", count: "456 detecciones" },
      ],
    },
    {
      title: "Recomendaciones de Seguridad",
      description: "Mejores prácticas para proteger tu infraestructura",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      items: [
        { name: "Deshabilitar servicios innecesarios", risk: "info", count: "Crítico" },
        { name: "Actualizar versiones de software", risk: "info", count: "Importante" },
        { name: "Implementar autenticación fuerte", risk: "info", count: "Recomendado" },
        { name: "Configurar firewalls correctamente", risk: "info", count: "Esencial" },
      ],
    },
  ]

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "info":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Inteligencia de Seguridad
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Insights en tiempo real sobre amenazas emergentes y recomendaciones de seguridad basadas en datos globales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {insights.map((insight, index) => (
            <Card key={index} className="bg-card/80 backdrop-blur-sm border-border/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {insight.icon}
                  {insight.title}
                </CardTitle>
                <CardDescription>{insight.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insight.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{item.name}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getRiskColor(item.risk)}>
                          {item.count}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
