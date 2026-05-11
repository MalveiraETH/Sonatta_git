import { useState } from 'react'
import { Calendar as CalendarIcon, Clock, Plus, User } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Badge } from '@/components/ui/badge'
import { mockAppointments } from '@/lib/data'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00']

export default function Agenda() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const { toast } = useToast()

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    toast({ title: 'Agendamento Confirmado', description: 'O paciente foi notificado por e-mail.' })
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Agenda</h1>
          <p className="text-muted-foreground">Gerencie seus compromissos diários.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" /> Novo Agendamento
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Agendamento</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateAppointment} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="patient">Paciente</Label>
                <div className="relative">
                  <User className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="patient" placeholder="Buscar paciente..." className="pl-9" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Data</Label>
                  <Input id="date" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Horário</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Consulta</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rotina">Consulta de Rotina</SelectItem>
                    <SelectItem value="retorno">Retorno</SelectItem>
                    <SelectItem value="exame">Exame Clínico</SelectItem>
                    <SelectItem value="emergencia">Emergência</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="mt-6">
                <DialogClose asChild>
                  <Button variant="outline" type="button">
                    Cancelar
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button type="submit">Salvar Agendamento</Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        <Card className="lg:w-80 shrink-0 h-fit">
          <CardContent className="p-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border bg-card text-card-foreground shadow-sm w-full mx-auto"
            />
          </CardContent>
        </Card>

        <Card className="flex-1 overflow-auto">
          <CardContent className="p-0">
            <div className="divide-y border-t border-border">
              {timeSlots.map((slot) => {
                const apt = mockAppointments.find((a) => a.time === slot)
                return (
                  <div
                    key={slot}
                    className="flex min-h-[80px] group transition-colors hover:bg-muted/50"
                  >
                    <div className="w-20 shrink-0 border-r border-border p-4 flex flex-col items-center justify-start text-sm text-muted-foreground font-medium">
                      {slot}
                    </div>
                    <div className="flex-1 p-2 relative">
                      {apt ? (
                        <div className="absolute inset-2 bg-primary/10 border border-primary/20 rounded-md p-3 flex flex-col justify-between cursor-pointer hover:border-primary/50 transition-colors">
                          <div className="flex justify-between items-start">
                            <span className="font-semibold text-primary-foreground text-foreground">
                              {apt.patientName}
                            </span>
                            <Badge
                              variant={
                                apt.status === 'Confirmado'
                                  ? 'default'
                                  : apt.status === 'Pendente'
                                    ? 'secondary'
                                    : 'destructive'
                              }
                              className="text-[10px] h-5"
                            >
                              {apt.status}
                            </Badge>
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground gap-3 mt-2">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {apt.duration} min
                            </span>
                            <span>•</span>
                            <span>{apt.type}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-2 rounded-md border border-dashed border-transparent group-hover:border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-sm text-muted-foreground cursor-pointer">
                          <Plus className="w-4 h-4 mr-1" /> Adicionar
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
