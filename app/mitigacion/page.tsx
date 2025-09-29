import { Navbar } from "@/components/navbar"
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, Info } from "lucide-react"

export default function MitigacionPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Guía de Mitigación y Protección</h1>
            <p className="text-lg text-muted-foreground">
              Aprende cómo proteger tu infraestructura con las mejores prácticas de seguridad
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-card-foreground">Protección de Puertos</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Cierra puertos innecesarios</li>
                <li>• Usa firewalls para filtrar tráfico</li>
                <li>• Cambia puertos por defecto</li>
                <li>• Implementa fail2ban para SSH</li>
                <li>• Monitorea conexiones activas</li>
              </ul>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <Lock className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-card-foreground">Cifrado y SSL</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Usa HTTPS en todos los sitios</li>
                <li>• Implementa certificados SSL válidos</li>
                <li>• Configura HSTS headers</li>
                <li>• Usa protocolos TLS actualizados</li>
                <li>• Cifra bases de datos sensibles</li>
              </ul>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-card-foreground">Monitoreo Continuo</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Configura alertas de seguridad</li>
                <li>• Revisa logs regularmente</li>
                <li>• Usa herramientas de SIEM</li>
                <li>• Monitorea tráfico anómalo</li>
                <li>• Audita accesos de usuarios</li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-2xl font-semibold text-card-foreground mb-6 flex items-center">
                <AlertTriangle className="w-6 h-6 text-destructive mr-3" />
                Vulnerabilidades Comunes y Cómo Evitarlas
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                    <h4 className="font-semibold text-destructive mb-2">Contraseñas Débiles</h4>
                    <p className="text-sm text-card-foreground mb-3">Una de las vulnerabilidades más explotadas</p>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        <strong>Solución:</strong> Usa contraseñas de 12+ caracteres
                      </p>
                      <p>
                        <strong>Herramientas:</strong> Gestores de contraseñas
                      </p>
                      <p>
                        <strong>Extra:</strong> Habilita autenticación 2FA
                      </p>
                    </div>
                  </div>

                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                    <h4 className="font-semibold text-destructive mb-2">Software Desactualizado</h4>
                    <p className="text-sm text-card-foreground mb-3">Sistemas sin parches de seguridad</p>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        <strong>Solución:</strong> Actualiza regularmente
                      </p>
                      <p>
                        <strong>Herramientas:</strong> Automatiza actualizaciones
                      </p>
                      <p>
                        <strong>Extra:</strong> Suscríbete a alertas de seguridad
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-chart-2/10 border border-chart-2/20 rounded-lg p-4">
                    <h4 className="font-semibold text-chart-2 mb-2">Configuraciones por Defecto</h4>
                    <p className="text-sm text-card-foreground mb-3">Servicios con configuración insegura</p>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        <strong>Solución:</strong> Cambia credenciales por defecto
                      </p>
                      <p>
                        <strong>Herramientas:</strong> Guías de hardening
                      </p>
                      <p>
                        <strong>Extra:</strong> Deshabilita servicios innecesarios
                      </p>
                    </div>
                  </div>

                  <div className="bg-chart-2/10 border border-chart-2/20 rounded-lg p-4">
                    <h4 className="font-semibold text-chart-2 mb-2">Acceso Sin Restricciones</h4>
                    <p className="text-sm text-card-foreground mb-3">Servicios expuestos públicamente</p>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        <strong>Solución:</strong> Implementa listas blancas de IP
                      </p>
                      <p>
                        <strong>Herramientas:</strong> VPN, firewalls
                      </p>
                      <p>
                        <strong>Extra:</strong> Usa principio de menor privilegio
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border/30">
              <h3 className="text-2xl font-semibold text-card-foreground mb-6 flex items-center">
                <CheckCircle className="w-6 h-6 text-primary mr-3" />
                Lista de Verificación de Seguridad
              </h3>

              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <h4 className="font-semibold text-card-foreground mb-3">Básico</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Firewall configurado</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Contraseñas fuertes</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Software actualizado</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Backups regulares</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-card-foreground mb-3">Intermedio</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>SSL/TLS implementado</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Monitoreo de logs</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Autenticación 2FA</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Escaneos regulares</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-card-foreground mb-3">Avanzado</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>IDS/IPS configurado</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Segmentación de red</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Plan de respuesta</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Auditorías externas</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <Info className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold text-card-foreground mb-2">Consejo Importante</h4>
                  <p className="text-sm text-muted-foreground">
                    La seguridad es un proceso continuo, no un destino. Mantén tus sistemas actualizados, realiza
                    escaneos regulares y mantente informado sobre las últimas amenazas y vulnerabilidades. Considera
                    implementar un programa de seguridad integral que incluya políticas, procedimientos y capacitación
                    del personal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
