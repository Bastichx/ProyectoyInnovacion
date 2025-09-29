import { Navbar } from "@/components/navbar"

export default function RecomendacionesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Recomendaciones de Seguridad</h1>
            <p className="text-lg text-muted-foreground">
              Guías detalladas para fortalecer la seguridad de tu infraestructura
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-chart-3 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-card-foreground">Puertos Críticos Expuestos</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Se han detectado puertos críticos expuestos que requieren atención inmediata.
              </p>
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <h4 className="font-semibold text-destructive mb-2">Acción Requerida:</h4>
                <ul className="space-y-1 text-sm text-card-foreground">
                  <li>• Cerrar puertos innecesarios (22, 23, 3389)</li>
                  <li>• Implementar VPN para acceso remoto</li>
                  <li>• Configurar fail2ban para SSH</li>
                  <li>• Cambiar puertos por defecto</li>
                </ul>
              </div>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-chart-2 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-card-foreground">Servicios Desactualizados</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Algunos servicios están ejecutando versiones desactualizadas con vulnerabilidades conocidas.
              </p>
              <div className="bg-chart-2/10 border border-chart-2/20 rounded-lg p-4">
                <h4 className="font-semibold text-chart-2 mb-2">Recomendaciones:</h4>
                <ul className="space-y-1 text-sm text-card-foreground">
                  <li>• Actualizar Apache a la versión más reciente</li>
                  <li>• Aplicar parches de seguridad de MySQL</li>
                  <li>• Revisar configuraciones de SSL/TLS</li>
                  <li>• Implementar certificados válidos</li>
                </ul>
              </div>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-chart-1 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-card-foreground">Configuración Segura</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Mejores prácticas para mantener una configuración segura y robusta.
              </p>
              <div className="bg-chart-1/10 border border-chart-1/20 rounded-lg p-4">
                <h4 className="font-semibold text-chart-1 mb-2">Buenas Prácticas:</h4>
                <ul className="space-y-1 text-sm text-card-foreground">
                  <li>• Implementar autenticación de dos factores</li>
                  <li>• Configurar logs de auditoría</li>
                  <li>• Establecer políticas de contraseñas fuertes</li>
                  <li>• Realizar copias de seguridad regulares</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
