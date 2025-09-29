"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Shield, Info, RefreshCw, ShieldCheck, Fingerprint } from "lucide-react"

interface ScanResult {
  port: number
  service: string
  status: "open" | "closed" | "filtered"
  version?: string
  riskLevel: "low" | "medium" | "high"
  description?: string
  recommendations?: string[]
  detectedTechnologies?: string[]
  fingerprint?: string
  confidence?: number
}

interface ScanResultsTableProps {
  results: ScanResult[]
  target: string
  onRescan?: () => void
}

export function ScanResultsTable({ results, target, onRescan }: ScanResultsTableProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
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

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case "high":
        return <AlertTriangle className="w-4 h-4" />
      case "medium":
        return <Info className="w-4 h-4" />
      case "low":
        return <Shield className="w-4 h-4" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-chart-1 text-chart-1-foreground border-chart-1"
      case "closed":
        return "bg-muted text-muted-foreground border-muted"
      case "filtered":
        return "bg-chart-2 text-black border-chart-2"
      default:
        return "bg-muted text-muted-foreground border-muted"
    }
  }

  const getServiceDescription = (service: string, port: number) => {
    const descriptions: Record<string, string> = {
      ssh: "Secure Shell - Acceso remoto seguro al servidor con cifrado",
      http: "Protocolo de transferencia de hipertexto - Servidor web sin cifrado",
      https: "HTTP seguro - Servidor web con cifrado SSL/TLS",
      ftp: "Protocolo de transferencia de archivos - Transmisión sin cifrado (INSEGURO)",
      telnet: "Protocolo de terminal remoto - Sin cifrado, altamente inseguro",
      smtp: "Protocolo de transferencia de correo - Servidor de email",
      pop3: "Protocolo de oficina postal v3 - Descarga de correo electrónico",
      imap: "Protocolo de acceso a mensajes de internet - Gestión de correo",
      dns: "Sistema de nombres de dominio - Resolución de nombres a IPs",
      mysql: "Base de datos MySQL - Sistema de gestión de bases de datos relacionales",
      postgresql: "Base de datos PostgreSQL - Sistema de gestión de bases de datos avanzado",
      redis: "Base de datos Redis - Almacén de estructuras de datos en memoria",
      mongodb: "Base de datos MongoDB - Base de datos NoSQL orientada a documentos",
      mssql: "Microsoft SQL Server - Sistema de gestión de bases de datos empresarial",
      oracle: "Oracle Database - Sistema de gestión de bases de datos empresarial",
      rdp: "Protocolo de escritorio remoto - Acceso gráfico remoto a Windows",
      vnc: "Virtual Network Computing - Acceso gráfico remoto multiplataforma",
      ldap: "Protocolo ligero de acceso a directorios - Servicio de directorio",
      snmp: "Protocolo simple de gestión de red - Monitoreo y gestión de dispositivos",
      kerberos: "Protocolo de autenticación Kerberos - Autenticación segura de red",
      nfs: "Sistema de archivos de red - Compartición de archivos en red",
      socks: "Protocolo SOCKS - Servidor proxy para túneles de red",
      unknown: `Servicio no identificado en puerto ${port} - Requiere análisis adicional`,
    }
    return descriptions[service] || `Servicio ${service} en puerto ${port}`
  }

  const getRecommendations = (service: string, riskLevel: string, status: string) => {
    if (status === "closed") {
      return ["Puerto cerrado - No se requieren acciones inmediatas", "Monitorear cambios en el estado del puerto"]
    }

    if (status === "filtered") {
      return [
        "Puerto filtrado por firewall - Configuración aparentemente segura",
        "Verificar reglas de firewall",
        "Monitorear intentos de acceso",
      ]
    }

    const recommendations: Record<string, string[]> = {
      ssh: [
        "Cambiar puerto por defecto (22) a uno no estándar",
        "Deshabilitar autenticación por contraseña",
        "Usar autenticación por clave pública RSA/Ed25519",
        "Implementar fail2ban para prevenir ataques de fuerza bruta",
        "Configurar timeout de sesión apropiado",
        "Restringir usuarios que pueden usar SSH",
      ],
      ftp: [
        "CRÍTICO: Migrar inmediatamente a SFTP o FTPS",
        "El protocolo FTP transmite credenciales en texto plano",
        "Restringir acceso por IP si es absolutamente necesario",
        "Considerar deshabilitar completamente el servicio",
        "Implementar monitoreo de transferencias",
      ],
      telnet: [
        "CRÍTICO: Deshabilitar inmediatamente el servicio Telnet",
        "Migrar a SSH para acceso remoto seguro",
        "Telnet transmite todo en texto plano incluyendo contraseñas",
        "Bloquear puerto 23 en firewall",
        "Auditar sistemas que puedan estar usando Telnet",
      ],
      http: [
        "Migrar completamente a HTTPS (puerto 443)",
        "Configurar redirección automática HTTP → HTTPS",
        "Implementar headers de seguridad (HSTS, CSP, etc.)",
        "Mantener servidor web actualizado",
        "Configurar Web Application Firewall (WAF)",
      ],
      https: [
        "Verificar certificado SSL/TLS válido y actualizado",
        "Configurar Perfect Forward Secrecy",
        "Implementar HTTP Strict Transport Security (HSTS)",
        "Deshabilitar protocolos SSL/TLS obsoletos",
        "Configurar Content Security Policy (CSP)",
      ],
      mysql: [
        "CRÍTICO: No exponer MySQL directamente a internet",
        "Usar conexiones SSL/TLS para todas las conexiones",
        "Implementar autenticación fuerte y roles de usuario",
        "Configurar firewall para restringir acceso",
        "Realizar backups regulares y cifrados",
        "Monitorear consultas y accesos",
      ],
      postgresql: [
        "Configurar autenticación SSL/TLS obligatoria",
        "Implementar Row Level Security (RLS)",
        "Restringir acceso por IP y usuario",
        "Configurar logging detallado de consultas",
        "Usar conexiones cifradas únicamente",
      ],
      redis: [
        "CRÍTICO: Redis no debe estar expuesto a internet",
        "Configurar autenticación con contraseña fuerte",
        "Implementar SSL/TLS para conexiones",
        "Restringir comandos peligrosos",
        "Configurar firewall restrictivo",
      ],
      rdp: [
        "Cambiar puerto por defecto (3389)",
        "Habilitar Network Level Authentication",
        "Usar VPN para acceso remoto",
        "Implementar autenticación multifactor",
        "Configurar políticas de bloqueo de cuenta",
        "Monitorear intentos de conexión",
      ],
      snmp: [
        "CRÍTICO: Cambiar community strings por defecto",
        "Usar SNMPv3 con autenticación y cifrado",
        "Restringir acceso por IP",
        "Deshabilitar si no es necesario",
        "Monitorear consultas SNMP",
      ],
    }

    return (
      recommendations[service] || [
        "Mantener el servicio actualizado con últimos parches",
        "Revisar configuración de seguridad",
        "Implementar monitoreo de accesos",
        "Restringir acceso según principio de menor privilegio",
      ]
    )
  }

  const getMitigations = (service: string, riskLevel: string) => {
    const mitigations: Record<string, string[]> = {
      ssh: [
        "Configurar firewall para limitar acceso",
        "Usar autenticación multifactor",
        "Monitorear logs de acceso",
        "Establecer timeout de sesión",
      ],
      ftp: [
        "Implementar conexiones cifradas",
        "Configurar chroot jail",
        "Limitar usuarios y permisos",
        "Auditar transferencias de archivos",
      ],
      rdp: [
        "Usar túneles VPN",
        "Implementar Network Level Authentication",
        "Configurar políticas de grupo",
        "Monitorear conexiones remotas",
      ],
      http: [
        "Implementar HTTPS con certificados válidos",
        "Configurar Content Security Policy",
        "Usar headers de seguridad HTTP",
        "Implementar rate limiting",
      ],
    }
    return mitigations[service] || ["Aplicar parches de seguridad", "Configurar monitoreo"]
  }

  const getSuggestions = (service: string, riskLevel: string) => {
    const suggestions: Record<string, string[]> = {
      ssh: [
        "Considerar usar certificados SSH",
        "Implementar bastion hosts",
        "Usar herramientas de gestión de claves",
        "Configurar alertas de acceso",
      ],
      ftp: [
        "Evaluar alternativas modernas como SFTP",
        "Implementar transferencias programadas",
        "Usar servicios cloud para archivos",
        "Considerar protocolos más seguros",
      ],
      rdp: [
        "Evaluar soluciones de acceso remoto modernas",
        "Implementar zero-trust access",
        "Usar herramientas de gestión remota",
        "Considerar VDI para mayor seguridad",
      ],
      http: [
        "Implementar CDN para mejor rendimiento",
        "Usar servicios de protección DDoS",
        "Considerar arquitectura serverless",
        "Implementar API Gateway",
      ],
    }
    return suggestions[service] || ["Revisar mejores prácticas del sector", "Considerar actualizaciones"]
  }

  const highRiskCount = results.filter((r) => r.riskLevel === "high").length
  const mediumRiskCount = results.filter((r) => r.riskLevel === "medium").length
  const lowRiskCount = results.filter((r) => r.riskLevel === "low").length
  const openCount = results.filter((r) => r.status === "open").length
  const closedCount = results.filter((r) => r.status === "closed").length
  const filteredCount = results.filter((r) => r.status === "filtered").length

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Análisis Avanzado de Puertos - Nmap Style</h2>
          <p className="text-muted-foreground">
            Objetivo: <span className="text-primary font-mono">{target}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {onRescan && (
            <Button onClick={onRescan} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Reescanear
            </Button>
          )}
        </div>
      </div>

      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
        <Card className="bg-card/80 backdrop-blur-sm border-border/30">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{results.length}</div>
            <div className="text-sm text-muted-foreground">Total Puertos</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-1/10 backdrop-blur-sm border-chart-1/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-1">{openCount}</div>
            <div className="text-sm text-muted-foreground">Abiertos</div>
          </CardContent>
        </Card>
        <Card className="bg-muted/10 backdrop-blur-sm border-muted/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-muted-foreground">{closedCount}</div>
            <div className="text-sm text-muted-foreground">Cerrados</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-2/10 backdrop-blur-sm border-chart-2/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-2">{filteredCount}</div>
            <div className="text-sm text-muted-foreground">Filtrados</div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/10 backdrop-blur-sm border-destructive/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{highRiskCount}</div>
            <div className="text-sm text-muted-foreground">Alto Riesgo</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-2/10 backdrop-blur-sm border-chart-2/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-2">{mediumRiskCount}</div>
            <div className="text-sm text-muted-foreground">Medio Riesgo</div>
          </CardContent>
        </Card>
        <Card className="bg-chart-1/10 backdrop-blur-sm border-chart-1/20">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-chart-1">{lowRiskCount}</div>
            <div className="text-sm text-muted-foreground">Bajo Riesgo</div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Results */}
      <div className="space-y-4">
        {results.map((result) => (
          <Card key={result.port} className="bg-card/80 backdrop-blur-sm border-border/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-mono font-bold text-primary">{result.port}</div>
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {result.service.toUpperCase()}
                      {result.confidence && (
                        <Badge variant="outline" className="text-xs">
                          <Fingerprint className="w-3 h-3 mr-1" />
                          {result.confidence}% confianza
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>{getServiceDescription(result.service, result.port)}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={getStatusColor(result.status)}>
                    {result.status.toUpperCase()}
                  </Badge>
                  <Badge className={getRiskColor(result.riskLevel)}>
                    <div className="flex items-center gap-1">
                      {getRiskIcon(result.riskLevel)}
                      RIESGO {result.riskLevel.toUpperCase()}
                    </div>
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {result.version && (
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-1">VERSIÓN DETECTADA</h4>
                  <p className="font-mono text-sm bg-muted/30 backdrop-blur-sm p-2 rounded border border-border/20">
                    {result.version}
                  </p>
                </div>
              )}

              {result.fingerprint && (
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-1">HUELLA DIGITAL (FINGERPRINT)</h4>
                  <p className="font-mono text-xs bg-muted/30 backdrop-blur-sm p-2 rounded border border-border/20 text-muted-foreground">
                    {result.fingerprint}
                  </p>
                </div>
              )}

              {result.detectedTechnologies && result.detectedTechnologies.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2">TECNOLOGÍAS DETECTADAS</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.detectedTechnologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs bg-muted/30 backdrop-blur-sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6">
                {/* Enhanced Recommendations */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-chart-1" />
                    <h4 className="font-semibold text-sm text-muted-foreground">
                      RECOMENDACIONES DE SEGURIDAD
                      {result.riskLevel === "high" && <span className="text-destructive ml-2">(CRÍTICO)</span>}
                    </h4>
                  </div>
                  <ul className="space-y-1">
                    {getRecommendations(result.service, result.riskLevel, result.status).map((rec, index) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <span className={`mt-1 ${result.riskLevel === "high" ? "text-destructive" : "text-chart-1"}`}>
                          •
                        </span>
                        <span
                          className={
                            result.riskLevel === "high" && rec.includes("CRÍTICO")
                              ? "font-semibold text-destructive"
                              : ""
                          }
                        >
                          {rec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
