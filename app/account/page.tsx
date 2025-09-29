"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Shield, TrendingUp, Award, Clock, Target, BarChart3, Zap } from "lucide-react"

interface UserStats {
  totalScans: number
  threatsDetected: number
  totalTime: string
  weeklyActivity: number[]
  achievements: string[]
  securityLevel: string
  recentActivity: Array<{
    action: string
    time: string
    result: string
  }>
}

export default function AccountPage() {
  const [stats, setStats] = useState<UserStats>({
    totalScans: 247,
    threatsDetected: 18,
    totalTime: "42h 15m",
    weeklyActivity: [12, 8, 15, 22, 18, 25, 19],
    achievements: ["Experto en Seguridad", "100 Escaneos", "Detector de Amenazas"],
    securityLevel: "Avanzado",
    recentActivity: [
      { action: "Escaneo completo de red", time: "Hace 2 horas", result: "3 vulnerabilidades" },
      { action: "Análisis de amenazas", time: "Hace 5 horas", result: "Todo seguro" },
      { action: "Escaneo rápido", time: "Ayer", result: "1 alerta menor" },
    ],
  })

  const getSecurityLevelColor = (level: string) => {
    switch (level) {
      case "Principiante":
        return "bg-yellow-500"
      case "Intermedio":
        return "bg-blue-500"
      case "Avanzado":
        return "bg-green-500"
      case "Experto":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Mi Perfil de Seguridad</h1>
          <p className="text-white/80 text-lg">Panel personalizado de actividad y logros</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white/10">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20">
              Resumen
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-white data-[state=active]:bg-white/20">
              Actividad
            </TabsTrigger>
            <TabsTrigger value="achievements" className="text-white data-[state=active]:bg-white/20">
              Logros
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="text-white data-[state=active]:bg-white/20">
              Recomendaciones
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Total Escaneos</CardTitle>
                  <Shield className="h-4 w-4 text-white/70" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.totalScans}</div>
                  <p className="text-xs text-white/60">+12% desde el mes pasado</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Amenazas Detectadas</CardTitle>
                  <Target className="h-4 w-4 text-white/70" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.threatsDetected}</div>
                  <p className="text-xs text-white/60">-5% menos que el promedio</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Tiempo Total</CardTitle>
                  <Clock className="h-4 w-4 text-white/70" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.totalTime}</div>
                  <p className="text-xs text-white/60">Esta semana: 8h 30m</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Nivel de Seguridad</CardTitle>
                  <Award className="h-4 w-4 text-white/70" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getSecurityLevelColor(stats.securityLevel)} text-white`}>
                      {stats.securityLevel}
                    </Badge>
                  </div>
                  <Progress value={75} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Actividad Semanal</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end space-x-2 h-32">
                  {stats.weeklyActivity.map((value, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div
                        className="bg-white/30 rounded-t"
                        style={{ height: `${(value / Math.max(...stats.weeklyActivity)) * 100}px`, width: "20px" }}
                      />
                      <span className="text-xs text-white/60">{["L", "M", "X", "J", "V", "S", "D"][index]}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Actividad Reciente</span>
                </CardTitle>
                <CardDescription className="text-white/60">Tus últimas acciones en la plataforma</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                      <div>
                        <p className="text-white font-medium">{activity.action}</p>
                        <p className="text-white/60 text-sm">{activity.time}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-white border-white/30">
                      {activity.result}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.achievements.map((achievement, index) => (
                <Card key={index} className="bg-white/10 border-white/20">
                  <CardHeader className="text-center">
                    <Award className="h-12 w-12 text-yellow-400 mx-auto mb-2" />
                    <CardTitle className="text-white">{achievement}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-white/60 text-sm">Logro desbloqueado por tu excelente trabajo en seguridad</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <span>Recomendación Personalizada</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">
                    Basado en tu actividad, te recomendamos realizar escaneos más profundos en las redes que has
                    identificado como vulnerables.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-blue-400" />
                    <span>Mejora Sugerida</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">
                    Considera programar escaneos automáticos semanales para mantener un monitoreo constante de tu
                    infraestructura.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
