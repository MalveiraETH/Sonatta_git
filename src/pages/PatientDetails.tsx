import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Phone, Mail, FileText, Calendar, DollarSign, Download } from 'lucide-react'
import { mockPatients, mockAppointments } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export default function PatientDetails() {
  const { id } = useParams()
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <h2 className="text-2xl font-bold">Paciente não encontrado</h2>
        <Button asChild>
          <Link to="/pacientes">Voltar para lista</Link>
        </Button>
      </div>
    )
  }

  const patientAppointments = mockAppointments.filter((a) => a.patientId === id)

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/pacientes">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Perfil do Paciente</h1>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="w-24 h-24 border-2 border-border shadow-sm">
              <AvatarImage src={patient.avatar} />
              <AvatarFallback className="text-2xl">{patient.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{patient.name}</h2>
                  <div className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
                    CPF: {patient.cpf} • <Badge variant="outline">{patient.status}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-2" /> WhatsApp
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" /> E-mail
                  </Button>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground mb-1">Telefone</div>
                  <div className="font-medium">{patient.phone}</div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Email</div>
                  <div className="font-medium">{patient.email}</div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Última Visita</div>
                  <div className="font-medium">
                    {new Date(patient.lastVisit).toLocaleDateString('pt-BR')}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Plano de Saúde</div>
                  <div className="font-medium">Unimed Nacional</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="prontuario" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="prontuario">
            <FileText className="w-4 h-4 mr-2" /> Prontuário
          </TabsTrigger>
          <TabsTrigger value="anexos">
            <FileText className="w-4 h-4 mr-2" /> Anexos e Exames
          </TabsTrigger>
          <TabsTrigger value="financeiro">
            <DollarSign className="w-4 h-4 mr-2" /> Histórico Financeiro
          </TabsTrigger>
        </TabsList>
        <TabsContent value="prontuario" className="mt-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Histórico de Consultas</h3>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" /> Nova Evolução
            </Button>
          </div>
          {patientAppointments.length > 0 ? (
            patientAppointments.map((apt, idx) => (
              <Card key={idx}>
                <CardHeader className="pb-3 flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />{' '}
                      {new Date(apt.date).toLocaleDateString('pt-BR')} - {apt.type}
                    </CardTitle>
                    <CardDescription>Dr. Roberto Almeida</CardDescription>
                  </div>
                  <Badge>{apt.status}</Badge>
                </CardHeader>
                <CardContent className="text-sm">
                  <p className="text-muted-foreground bg-muted p-3 rounded-md">
                    Paciente apresentou melhora nos sintomas relatados anteriormente. Pressão
                    arterial normal. Recomendado manter a medicação atual e retornar em 6 meses para
                    acompanhamento.
                  </p>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                Nenhuma consulta registrada.
              </CardContent>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="anexos" className="mt-6">
          <Card>
            <CardContent className="p-8 flex flex-col items-center justify-center border-dashed border-2 m-4 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">Nenhum anexo</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Arraste arquivos aqui ou clique para fazer upload.
              </p>
              <Button variant="outline">Selecionar Arquivos</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="financeiro" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Pagamentos</CardTitle>
              <CardDescription>Histórico de cobranças e faturamentos.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Consulta de Rotina</div>
                    <div className="text-xs text-muted-foreground">15/10/2023</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="font-semibold text-primary">R$ 350,00</div>
                    <Badge variant="outline" className="border-primary text-primary">
                      Pago
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
