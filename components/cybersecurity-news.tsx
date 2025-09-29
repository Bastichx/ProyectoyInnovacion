"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Calendar, TrendingUp } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface NewsArticle {
  title: string
  description: string
  url: string
  publishedAt: string
  source: {
    name: string
  }
  urlToImage?: string
}

export function CybersecurityNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchNews()
  }, [])

  const fetchNews = async () => {
    try {
      setLoading(true)
      setError(null)

      // Using NewsAPI with cybersecurity keywords
      const response = await fetch("/api/news")

      if (!response.ok) {
        throw new Error("Failed to fetch news")
      }

      const data = await response.json()
      setArticles(data.articles?.slice(0, 6) || [])
    } catch (err) {
      console.error("[v0] Error fetching news:", err)
      setError("Error al cargar las noticias")
      // Fallback to mock data for demo
      setArticles(getMockNews())
    } finally {
      setLoading(false)
    }
  }

  const getMockNews = (): NewsArticle[] => [
    {
      title: "Nueva vulnerabilidad crítica descubierta en sistemas de red empresariales",
      description:
        "Investigadores de seguridad han identificado una vulnerabilidad de día cero que afecta a millones de dispositivos de red corporativos.",
      url: "#",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { name: "CyberSecurity Today" },
    },
    {
      title: "Aumento del 300% en ataques de ransomware dirigidos a infraestructuras críticas",
      description:
        "Los ciberdelincuentes están intensificando sus esfuerzos contra sectores como energía, salud y transporte.",
      url: "#",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      source: { name: "InfoSec News" },
    },
    {
      title: "Nuevas técnicas de evasión de firewalls detectadas en campañas APT",
      description:
        "Grupos de amenazas persistentes avanzadas están utilizando métodos sofisticados para eludir las defensas tradicionales.",
      url: "#",
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      source: { name: "Threat Intelligence" },
    },
    {
      title: "Actualización crítica de seguridad para servidores web Apache",
      description:
        "Se recomienda aplicar inmediatamente el parche para prevenir ataques de ejecución remota de código.",
      url: "#",
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      source: { name: "Security Alerts" },
    },
    {
      title: "Phishing sofisticado utiliza IA para crear correos más convincentes",
      description:
        "Los atacantes están empleando inteligencia artificial para generar mensajes de phishing altamente personalizados.",
      url: "#",
      publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
      source: { name: "AI Security Watch" },
    },
    {
      title: "Botnet masiva desmantelada por operación internacional",
      description:
        "Autoridades de múltiples países colaboraron para desarticular una red de más de 100,000 dispositivos comprometidos.",
      url: "#",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      source: { name: "Law Enforcement Today" },
    },
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Hace menos de 1 hora"
    if (diffInHours < 24) return `Hace ${diffInHours} horas`
    if (diffInHours < 48) return "Hace 1 día"
    return `Hace ${Math.floor(diffInHours / 24)} días`
  }

  const getSeverityBadge = (title: string) => {
    const lowerTitle = title.toLowerCase()
    if (lowerTitle.includes("crítica") || lowerTitle.includes("crítico") || lowerTitle.includes("zero-day")) {
      return (
        <Badge variant="destructive" className="text-xs">
          Crítico
        </Badge>
      )
    }
    if (lowerTitle.includes("vulnerabilidad") || lowerTitle.includes("ataque") || lowerTitle.includes("ransomware")) {
      return (
        <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">
          Alto
        </Badge>
      )
    }
    return (
      <Badge variant="outline" className="text-xs">
        Informativo
      </Badge>
    )
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Últimas Noticias de Ciberseguridad
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Mantente informado sobre las últimas amenazas, vulnerabilidades y desarrollos en el mundo de la
            ciberseguridad.
          </p>
        </div>

        {error && (
          <div className="text-center mb-8">
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={fetchNews} variant="outline">
              Reintentar
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <Card key={index} className="bg-card/80 backdrop-blur-sm border-border/30">
                  <CardHeader>
                    <Skeleton className="h-4 w-20 mb-2" />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full mb-4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))
            : articles.map((article, index) => (
                <Card
                  key={index}
                  className="bg-card/80 backdrop-blur-sm border-border/30 hover:bg-card/90 transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      {getSeverityBadge(article.title)}
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(article.publishedAt)}
                      </div>
                    </div>
                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{article.source.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                      {article.description}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto text-primary hover:text-primary/80"
                      onClick={() => article.url !== "#" && window.open(article.url, "_blank")}
                    >
                      Leer más
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
        </div>

        <div className="text-center mt-12">
          <Button onClick={fetchNews} variant="outline" className="px-8 bg-transparent">
            Actualizar Noticias
          </Button>
        </div>
      </div>
    </section>
  )
}
