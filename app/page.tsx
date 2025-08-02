"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  CreditCard,
  CheckCircle,
  Calculator,
  Calendar,
  Bell,
  BarChart3,
  FileText,
  Settings,
  Search,
  Send,
  Check,
  X,
} from "lucide-react"

const modules = [
  { id: "solicitudes", title: "Solicitudes de Crédito", icon: CreditCard },
  { id: "aprobacion", title: "Aprobación de Créditos", icon: CheckCircle },
  { id: "calculo", title: "Cálculo Financiero", icon: Calculator },
  { id: "seguimiento", title: "Seguimiento de Pagos", icon: Calendar },
  { id: "alertas", title: "Alertas y Recordatorios", icon: Bell },
  { id: "dashboard", title: "Dashboard", icon: BarChart3 },
  { id: "historial", title: "Historial / Bitácora", icon: FileText },
  { id: "configuracion", title: "Configuración", icon: Settings },
]

// Mock data
const pendingApplications = [
  { id: 1, empresa: "Tech Solutions SA", monto: "$50,000", fecha: "2024-01-15", estado: "Pendiente" },
  { id: 2, empresa: "Constructora ABC", monto: "$120,000", fecha: "2024-01-14", estado: "En Revisión" },
  { id: 3, empresa: "Comercial XYZ", monto: "$75,000", fecha: "2024-01-13", estado: "Pendiente" },
]

const payments = [
  { mes: "Enero 2024", monto: "$5,200", estado: "Pagado", fecha: "2024-01-15", color: "bg-green-100 text-green-800" },
  {
    mes: "Febrero 2024",
    monto: "$5,200",
    estado: "Pendiente",
    fecha: "2024-02-15",
    color: "bg-yellow-100 text-yellow-800",
  },
  { mes: "Marzo 2024", monto: "$5,200", estado: "Vencido", fecha: "2024-03-15", color: "bg-red-100 text-red-800" },
]

const alerts = [
  { id: 1, mensaje: "Pago próximo en 3 días - Tech Solutions SA", tipo: "warning" },
  { id: 2, mensaje: "Crédito con atraso - Constructora ABC", tipo: "error" },
  { id: 3, mensaje: "Solicitud pendiente de revisión", tipo: "info" },
]

const historyLog = [
  { usuario: "Admin", accion: "Aprobó crédito", fecha: "2024-01-15 10:30", modulo: "Aprobación" },
  { usuario: "Analista1", accion: "Creó solicitud", fecha: "2024-01-15 09:15", modulo: "Solicitudes" },
  { usuario: "Admin", accion: "Modificó configuración", fecha: "2024-01-14 16:45", modulo: "Configuración" },
]

export default function LeasingSystem() {
  const [activeModule, setActiveModule] = useState("dashboard")
  const [calculatorResults, setCalculatorResults] = useState(null)

  const calculateLoan = (amount, rate, term) => {
    const monthlyRate = rate / 100 / 12
    const monthlyPayment =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1)
    const totalPayment = monthlyPayment * term
    const totalInterest = totalPayment - amount

    setCalculatorResults({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    })
  }

  const renderModule = () => {
    switch (activeModule) {
      case "solicitudes":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Nueva Solicitud de Crédito
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="empresa">Nombre de la Empresa</Label>
                  <Input id="empresa" placeholder="Ingrese el nombre de la empresa" />
                </div>
                <div>
                  <Label htmlFor="monto">Monto Solicitado</Label>
                  <Input id="monto" type="number" placeholder="$0.00" />
                </div>
                <div>
                  <Label htmlFor="plazo">Plazo en Meses</Label>
                  <Input id="plazo" type="number" placeholder="12" />
                </div>
                <div>
                  <Label htmlFor="responsable">Responsable del Crédito</Label>
                  <Input id="responsable" placeholder="Nombre del responsable" />
                </div>
              </div>
              <Button className="w-full md:w-auto">
                <Send className="h-4 w-4 mr-2" />
                Enviar Solicitud
              </Button>
            </CardContent>
          </Card>
        )

      case "aprobacion":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Solicitudes Pendientes de Aprobación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Empresa</th>
                      <th className="text-left p-2">Monto</th>
                      <th className="text-left p-2">Fecha</th>
                      <th className="text-left p-2">Estado</th>
                      <th className="text-left p-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingApplications.map((app) => (
                      <tr key={app.id} className="border-b hover:bg-gray-50">
                        <td className="p-2">{app.empresa}</td>
                        <td className="p-2 font-semibold">{app.monto}</td>
                        <td className="p-2">{app.fecha}</td>
                        <td className="p-2">
                          <Badge variant="outline">{app.estado}</Badge>
                        </td>
                        <td className="p-2">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="text-green-600 bg-transparent">
                              <Check className="h-4 w-4 mr-1" />
                              Aprobar
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 bg-transparent">
                              <X className="h-4 w-4 mr-1" />
                              Rechazar
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )

      case "calculo":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Calculadora Financiera
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="calc-monto">Monto del Crédito</Label>
                  <Input id="calc-monto" type="number" placeholder="$100,000" />
                </div>
                <div>
                  <Label htmlFor="calc-tasa">Tasa de Interés Anual (%)</Label>
                  <Input id="calc-tasa" type="number" placeholder="12.5" step="0.1" />
                </div>
                <div>
                  <Label htmlFor="calc-plazo">Plazo en Meses</Label>
                  <Input id="calc-plazo" type="number" placeholder="24" />
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    const amount = Number.parseFloat(document.getElementById("calc-monto").value) || 100000
                    const rate = Number.parseFloat(document.getElementById("calc-tasa").value) || 12.5
                    const term = Number.parseInt(document.getElementById("calc-plazo").value) || 24
                    calculateLoan(amount, rate, term)
                  }}
                >
                  Calcular
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resultados del Cálculo</CardTitle>
              </CardHeader>
              <CardContent>
                {calculatorResults ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="text-sm text-gray-600">Pago Mensual</div>
                      <div className="text-2xl font-bold text-blue-600">${calculatorResults.monthlyPayment}</div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="text-sm text-gray-600">Total a Pagar</div>
                      <div className="text-2xl font-bold text-green-600">${calculatorResults.totalPayment}</div>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="text-sm text-gray-600">Interés Total</div>
                      <div className="text-2xl font-bold text-orange-600">${calculatorResults.totalInterest}</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    Ingrese los datos y presione "Calcular" para ver los resultados
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )

      case "seguimiento":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Seguimiento de Pagos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Mes</th>
                      <th className="text-left p-2">Monto a Pagar</th>
                      <th className="text-left p-2">Estado</th>
                      <th className="text-left p-2">Fecha Límite</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-2">{payment.mes}</td>
                        <td className="p-2 font-semibold">{payment.monto}</td>
                        <td className="p-2">
                          <Badge className={payment.color}>{payment.estado}</Badge>
                        </td>
                        <td className="p-2">{payment.fecha}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )

      case "alertas":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Alertas y Recordatorios
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.tipo === "error"
                        ? "bg-red-50 border-red-400"
                        : alert.tipo === "warning"
                          ? "bg-yellow-50 border-yellow-400"
                          : "bg-blue-50 border-blue-400"
                    }`}
                  >
                    <p className="text-sm">{alert.mensaje}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline">Enviar Recordatorio Manual</Button>
                <Button>Activar Automatización</Button>
              </div>
            </CardContent>
          </Card>
        )

      case "dashboard":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Créditos Activos</p>
                    <p className="text-3xl font-bold text-blue-600">24</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Créditos Morosos</p>
                    <p className="text-3xl font-bold text-red-600">3</p>
                  </div>
                  <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Bell className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Prestado</p>
                    <p className="text-3xl font-bold text-green-600">$2.4M</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Tasa Promedio</p>
                    <p className="text-3xl font-bold text-purple-600">12.5%</p>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Calculator className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 lg:col-span-4">
              <CardHeader>
                <CardTitle>Resumen de Actividad</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Gráfico de barras - Actividad mensual</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "historial":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Historial de Actividades
              </CardTitle>
              <div className="flex items-center gap-2 mt-4">
                <Search className="h-4 w-4 text-gray-400" />
                <Input placeholder="Buscar en el historial..." className="max-w-sm" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Usuario</th>
                      <th className="text-left p-2">Acción</th>
                      <th className="text-left p-2">Fecha</th>
                      <th className="text-left p-2">Módulo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historyLog.map((log, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-2 font-medium">{log.usuario}</td>
                        <td className="p-2">{log.accion}</td>
                        <td className="p-2 text-sm text-gray-600">{log.fecha}</td>
                        <td className="p-2">
                          <Badge variant="outline">{log.modulo}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )

      case "configuracion":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configuración del Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="tasa-default">Tasa de Interés por Defecto (%)</Label>
                    <Input id="tasa-default" type="number" defaultValue="12.5" step="0.1" />
                  </div>
                  <div>
                    <Label htmlFor="penalizacion">Penalización por Atraso (%)</Label>
                    <Input id="penalizacion" type="number" defaultValue="2.0" step="0.1" />
                  </div>
                  <div>
                    <Label htmlFor="duracion-max">Duración Máxima (meses)</Label>
                    <Input id="duracion-max" type="number" defaultValue="60" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="monto-min">Monto Mínimo de Crédito</Label>
                    <Input id="monto-min" type="number" defaultValue="10000" />
                  </div>
                  <div>
                    <Label htmlFor="monto-max">Monto Máximo de Crédito</Label>
                    <Input id="monto-max" type="number" defaultValue="500000" />
                  </div>
                  <div>
                    <Label htmlFor="dias-gracia">Días de Gracia</Label>
                    <Input id="dias-gracia" type="number" defaultValue="5" />
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <Button>Guardar Configuración</Button>
                <Button variant="outline">Restaurar Valores por Defecto</Button>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return <div>Módulo no encontrado</div>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sistema para Arrendadora</h1>
              <div className="text-sm text-gray-500">Panel de Administración</div>
              <div className="mt-2 px-3 py-2 bg-yellow-100 text-yellow-800 rounded text-xs font-semibold">
              Este es un sistema sin datos reales, para hacer una propuesta visible.
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="space-y-2">
              {modules.map((module) => {
                const Icon = module.icon
                return (
                  <button
                    key={module.id}
                    onClick={() => setActiveModule(module.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeModule === module.id
                        ? "bg-blue-100 text-blue-700 border border-blue-200"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{module.title}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">{renderModule()}</div>
        </div>
      </div>
    </div>
  )
}
