"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Palette, Bell, Shield, Zap, Monitor, Globe, Sliders } from "lucide-react"

export default function SettingsPage() {
  const [theme, setTheme] = useState("blue")
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    slack: true,
  })
  const [autoScan, setAutoScan] = useState(true)

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Centro de Control Personal</h1>
          <p className="text-white/80 text-lg">Personaliza tu experiencia de seguridad</p>
        </div>

        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-white/10">
            <TabsTrigger value="appearance" className="text-white data-[state=active]:bg-white/20">
              <Palette className="h-4 w-4 mr-2" />
              Apariencia
            </TabsTrigger>
            <TabsTrigger value="notifications" className="text-white data-[state=active]:bg-white/20">
              <Bell className="h-4 w-4 mr-2" />
              Alertas
            </TabsTrigger>
            <TabsTrigger value="automation" className="text-white data-[state=active]:bg-white/20">
              <Zap className="h-4 w-4 mr-2" />
              Automatización
            </TabsTrigger>
            <TabsTrigger value="security" className="text-white data-[state=active]:bg-white/20">
              <Shield className="h-4 w-4 mr-2" />
              Seguridad
            </TabsTrigger>
            <TabsTrigger value="advanced" className="text-white data-[state=active]:bg-white/20">
              <Sliders className="h-4 w-4 mr-2" />
              Avanzado
            </TabsTrigger>
          </TabsList>

          <TabsContent value="appearance" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Personalización Visual</CardTitle>
                <CardDescription className="text-white/60">Configura la apariencia de tu interfaz</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-white">Tema de Color</Label>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blue">Azul Profesional</SelectItem>
                      <SelectItem value="dark">Oscuro Matrix</SelectItem>
                      <SelectItem value="hacker">Verde Hacker</SelectItem>
                      <SelectItem value="cyber">Ciberpunk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["blue", "dark", "hacker", "cyber"].map((themeOption) => (
                    <div
                      key={themeOption}
                      className={`p-4 rounded-lg cursor-pointer transition-all ${
                        theme === themeOption ? "ring-2 ring-white" : ""
                      }`}
                      style={{
                        background:
                          themeOption === "blue"
                            ? "#1e40af"
                            : themeOption === "dark"
                              ? "#000000"
                              : themeOption === "hacker"
                                ? "#00ff00"
                                : "#ff00ff",
                      }}
                      onClick={() => setTheme(themeOption)}
                    >
                      <div className="h-8 w-full bg-white/20 rounded mb-2" />
                      <div className="h-2 w-3/4 bg-white/40 rounded" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Layout Dashboard</CardTitle>
                <CardDescription className="text-white/60">Configura la disposición de tus widgets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 border-white/30 text-white bg-transparent">
                    <Monitor className="h-6 w-6 mb-2" />
                    <span>Clásico</span>
                  </Button>
                  <Button variant="outline" className="h-20 border-white/30 text-white bg-transparent">
                    <Sliders className="h-6 w-6 mb-2" />
                    <span>Compacto</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Alertas Personalizadas</CardTitle>
                <CardDescription className="text-white/60">
                  Configura cómo y cuándo recibir notificaciones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-white">Notificaciones por Email</Label>
                    <p className="text-sm text-white/60">Recibe alertas de seguridad por correo</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-white">Notificaciones Push</Label>
                    <p className="text-sm text-white/60">Alertas instantáneas en el navegador</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-white">Integración Slack</Label>
                    <p className="text-sm text-white/60">Enviar alertas a tu canal de Slack</p>
                  </div>
                  <Switch
                    checked={notifications.slack}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, slack: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Canal de Slack</Label>
                  <Input
                    placeholder="#security-alerts"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="automation" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Automatización Inteligente</CardTitle>
                <CardDescription className="text-white/60">
                  Configura tareas automáticas para optimizar tu workflow
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-white">Escaneos Automáticos</Label>
                    <p className="text-sm text-white/60">Ejecutar escaneos programados semanalmente</p>
                  </div>
                  <Switch checked={autoScan} onCheckedChange={setAutoScan} />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Frecuencia de Escaneo</Label>
                  <Select defaultValue="weekly">
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Diario</SelectItem>
                      <SelectItem value="weekly">Semanal</SelectItem>
                      <SelectItem value="monthly">Mensual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Exportación Automática</Label>
                  <Select defaultValue="pdf">
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Semanal</SelectItem>
                      <SelectItem value="csv">CSV Mensual</SelectItem>
                      <SelectItem value="json">JSON en Tiempo Real</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Configuración de Seguridad</CardTitle>
                <CardDescription className="text-white/60">
                  Ajusta los parámetros de seguridad de tus escaneos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-white">Nivel de Escaneo por Defecto</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Ligero</SelectItem>
                      <SelectItem value="medium">Medio</SelectItem>
                      <SelectItem value="deep">Profundo</SelectItem>
                      <SelectItem value="aggressive">Agresivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Timeout de Escaneo (segundos)</Label>
                  <Input type="number" defaultValue="300" className="bg-white/10 border-white/20 text-white" />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Puertos a Escanear</Label>
                  <Input
                    placeholder="80,443,22,21,25,53,110,995,993,143"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Configuración Avanzada</CardTitle>
                <CardDescription className="text-white/60">Opciones para usuarios expertos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-white">API Key Personal</Label>
                  <Input
                    type="password"
                    placeholder="Genera tu API key personalizada"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Integración con APIs Externas</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="border-white/30 text-white bg-transparent">
                      <Globe className="h-4 w-4 mr-2" />
                      VirusTotal
                    </Button>
                    <Button variant="outline" className="border-white/30 text-white bg-transparent">
                      <Shield className="h-4 w-4 mr-2" />
                      Shodan
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Atajos de Teclado</Label>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-white/5 rounded">
                      <span className="text-white/80">Escaneo rápido</span>
                      <kbd className="px-2 py-1 bg-white/20 rounded text-xs text-white">Ctrl + S</kbd>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-white/5 rounded">
                      <span className="text-white/80">Ver reportes</span>
                      <kbd className="px-2 py-1 bg-white/20 rounded text-xs text-white">Ctrl + R</kbd>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
