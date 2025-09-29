import { Navbar } from "@/components/navbar"

export default function SugerenciasPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Sugerencias de Seguridad</h1>
            <p className="text-lg text-muted-foreground">Consejos y mejores prácticas para mantener tu red segura</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Configuración de Firewall</h3>
              <p className="text-muted-foreground mb-4">
                Configura reglas de firewall restrictivas para limitar el acceso a puertos innecesarios.
              </p>
              <ul className="space-y-2 text-sm text-card-foreground">
                <li>• Bloquea puertos no utilizados</li>
                <li>• Implementa reglas de entrada y salida</li>
                <li>• Monitorea el tráfico regularmente</li>
              </ul>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Actualizaciones de Sistema</h3>
              <p className="text-muted-foreground mb-4">
                Mantén todos los sistemas y servicios actualizados con los últimos parches de seguridad.
              </p>
              <ul className="space-y-2 text-sm text-card-foreground">
                <li>• Programa actualizaciones automáticas</li>
                <li>• Revisa boletines de seguridad</li>
                <li>• Prueba actualizaciones en entorno de desarrollo</li>
              </ul>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Monitoreo de Red</h3>
              <p className="text-muted-foreground mb-4">
                Implementa sistemas de monitoreo continuo para detectar actividades sospechosas.
              </p>
              <ul className="space-y-2 text-sm text-card-foreground">
                <li>• Configura alertas de seguridad</li>
                <li>• Analiza logs regularmente</li>
                <li>• Implementa detección de intrusiones</li>
              </ul>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Gestión de Accesos</h3>
              <p className="text-muted-foreground mb-4">
                Controla y limita el acceso a sistemas críticos mediante autenticación robusta.
              </p>
              <ul className="space-y-2 text-sm text-card-foreground">
                <li>• Implementa autenticación multifactor</li>
                <li>• Usa principio de menor privilegio</li>
                <li>• Revisa permisos periódicamente</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
