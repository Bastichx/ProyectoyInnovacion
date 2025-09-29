import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Shield, Lock, Server, Network, Eye, FileText, Zap } from "lucide-react"

interface Vulnerability {
  id: string
  title: string
  severity: "critical" | "high" | "medium" | "low"
  category: string
  description: string
  impact: string
  mitigation: string[]
  icon: React.ReactNode
}

export function RecommendationsPage() {
  const vulnerabilities: Vulnerability[] = [
    {
      id: "ssh-default-port",
      title: "Puerto SSH por Defecto (22)",
      severity: "medium",
      category: "Configuración de Red",
      description:
        "El servicio SSH está ejecutándose en el puerto por defecto 22, lo que facilita a los atacantes identificar y atacar el servicio.",
      impact: "Los atacantes pueden realizar ataques de fuerza bruta más fácilmente al conocer el puerto SSH.",
      mitigation: [
        "Cambiar el puerto SSH a un puerto no estándar (ej: 2222, 2200)",
        "Configurar fail2ban para prevenir ataques de fuerza bruta",
        "Usar autenticación por clave pública en lugar de contraseñas",
        "Restringir acceso SSH por IP específicas",
      ],
      icon: <Network className="w-5 h-5" />,
    },
    {
      id: "ftp-insecure",
      title: "Servicio FTP Inseguro",
      severity: "high",
      category: "Protocolos Inseguros",
      description:
        "El protocolo FTP transmite credenciales y datos en texto plano, siendo vulnerable a ataques de interceptación.",
      impact: "Las credenciales y archivos pueden ser interceptados por atacantes en la red.",
      mitigation: [
        "Migrar a SFTP (SSH File Transfer Protocol) o FTPS",
        "Si FTP es necesario, usar solo en redes internas seguras",
        "Implementar cifrado de extremo a extremo para archivos sensibles",
        "Configurar firewall para restringir acceso FTP",
      ],
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "rdp-exposed",
      title: "RDP Expuesto a Internet",
      severity: "critical",
      category: "Acceso Remoto",
      description:
        "El servicio de Escritorio Remoto (RDP) está accesible desde Internet, siendo un vector de ataque común.",
      impact: "Los atacantes pueden obtener acceso completo al sistema mediante ataques de fuerza bruta o exploits.",
      mitigation: [
        "Usar VPN para acceso remoto en lugar de RDP directo",
        "Cambiar el puerto RDP por defecto (3389)",
        "Implementar autenticación de dos factores",
        "Configurar políticas de bloqueo de cuenta estrictas",
        "Usar Network Level Authentication (NLA)",
      ],
      icon: <Server className="w-5 h-5" />,
    },
    {
      id: "http-no-https",
      title: "Tráfico HTTP sin Cifrar",
      severity: "medium",
      category: "Cifrado",
      description:
        "El servidor web está sirviendo contenido a través de HTTP sin cifrado, exponiendo datos en tránsito.",
      impact: "Los datos transmitidos pueden ser interceptados y modificados por atacantes.",
      mitigation: [
        "Implementar certificados SSL/TLS y forzar HTTPS",
        "Configurar redirección automática de HTTP a HTTPS",
        "Implementar HSTS (HTTP Strict Transport Security)",
        "Usar certificados de autoridades confiables",
      ],
      icon: <Lock className="w-5 h-5" />,
    },
    {
      id: "outdated-services",
      title: "Servicios Desactualizados",
      severity: "high",
      category: "Gestión de Parches",
      description:
        "Se detectaron servicios ejecutándose con versiones desactualizadas que pueden contener vulnerabilidades conocidas.",
      impact: "Los atacantes pueden explotar vulnerabilidades conocidas para comprometer el sistema.",
      mitigation: [
        "Establecer un programa regular de actualización de software",
        "Suscribirse a alertas de seguridad de los proveedores",
        "Implementar herramientas de gestión de vulnerabilidades",
        "Realizar auditorías de seguridad periódicas",
      ],
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: "unnecessary-services",
      title: "Servicios Innecesarios Activos",
      severity: "medium",
      category: "Superficie de Ataque",
      description:
        "Se detectaron servicios ejecutándose que pueden no ser necesarios, aumentando la superficie de ataque.",
      impact: "Cada servicio adicional representa un potencial punto de entrada para atacantes.",
      mitigation: [
        "Realizar auditoría de servicios activos",
        "Deshabilitar servicios no utilizados",
        "Implementar principio de menor privilegio",
        "Documentar servicios necesarios y su propósito",
      ],
      icon: <Eye className="w-5 h-5" />,
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-600 text-white"
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-chart-2 text-black"
      case "low":
        return "bg-chart-1 text-chart-1-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
      case "high":
        return <AlertTriangle className="w-4 h-4" />
      case "medium":
      case "low":
        return <Shield className="w-4 h-4" />
      default:
        return null
    }
  }

  const criticalCount = vulnerabilities.filter((v) => v.severity === "critical").length
  const highCount = vulnerabilities.filter((v) => v.severity === "high").length
  const mediumCount = vulnerabilities.filter((v) => v.severity === "medium").length
  const lowCount = vulnerabilities.filter((v) => v.severity === "low").length

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          Sugerencias, Recomendaciones y Mitigación
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
          Guía completa de vulnerabilidades comunes y mejores prácticas de seguridad para proteger tu infraestructura de
          red.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <Card className="bg-red-600/10 backdrop-blur-sm border-red-600/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
            <div className="text-sm text-muted-foreground">Crítico</div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/10 backdrop-blur-sm border-destructive/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{highCount}</div>
            <div className="text-sm text-muted-foreground">Alto</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-2/10 backdrop-blur-sm border-chart-2/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-2">{mediumCount}</div>
            <div className="text-sm text-muted-foreground">Medio</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-1/10 backdrop-blur-sm border-chart-1/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-1">{lowCount}</div>
            <div className="text-sm text-muted-foreground">Bajo</div>
          </CardContent>
        </Card>
      </div>

      {/* Vulnerabilities Grid */}
      <div className="space-y-6">
        {vulnerabilities.map((vulnerability) => (
          <Card key={vulnerability.id} className="bg-card/80 backdrop-blur-sm border-border/30">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 backdrop-blur-sm rounded-lg text-primary border border-primary/20">
                    {vulnerability.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-foreground">{vulnerability.title}</CardTitle>
                    <CardDescription className="text-muted-foreground mt-1">{vulnerability.category}</CardDescription>
                  </div>
                </div>
                <Badge className={getSeverityColor(vulnerability.severity)}>
                  <div className="flex items-center gap-1">
                    {getSeverityIcon(vulnerability.severity)}
                    {vulnerability.severity.toUpperCase()}
                  </div>
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-2">DESCRIPCIÓN</h4>
                <p className="text-foreground">{vulnerability.description}</p>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-2">IMPACTO POTENCIAL</h4>
                <p className="text-foreground">{vulnerability.impact}</p>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-3">MEDIDAS DE MITIGACIÓN</h4>
                <div className="space-y-2">
                  {vulnerability.mitigation.map((measure, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-muted/20 backdrop-blur-sm rounded-lg border border-border/20"
                    >
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-foreground flex-1">{measure}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Best Practices Section */}
      <Card className="mt-12 bg-primary/5 backdrop-blur-sm border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            Mejores Prácticas Generales
          </CardTitle>
          <CardDescription>Recomendaciones fundamentales para mantener una postura de seguridad sólida</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Gestión de Accesos</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Implementar autenticación multifactor (MFA)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Usar principio de menor privilegio</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Revisar permisos regularmente</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Implementar rotación de credenciales</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Monitoreo y Respuesta</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Configurar logging centralizado</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Implementar alertas de seguridad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Realizar auditorías periódicas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Mantener plan de respuesta a incidentes</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
