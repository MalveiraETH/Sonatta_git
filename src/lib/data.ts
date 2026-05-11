export type PatientStatus = 'Ativo' | 'Inativo'
export type AppointmentStatus = 'Confirmado' | 'Pendente' | 'Cancelado' | 'Concluído'

export interface Patient {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  lastVisit: string
  status: PatientStatus
  avatar?: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  duration: number
  type: string
  status: AppointmentStatus
}

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Ana Silva Oliveira',
    cpf: '123.456.789-00',
    email: 'ana.silva@email.com',
    phone: '(11) 98765-4321',
    lastVisit: '2023-10-15',
    status: 'Ativo',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=1',
  },
  {
    id: '2',
    name: 'Carlos Santos Ferreira',
    cpf: '234.567.890-11',
    email: 'carlos.santos@email.com',
    phone: '(11) 97654-3210',
    lastVisit: '2023-11-02',
    status: 'Ativo',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=2',
  },
  {
    id: '3',
    name: 'Mariana Costa Souza',
    cpf: '345.678.901-22',
    email: 'mariana.costa@email.com',
    phone: '(11) 96543-2109',
    lastVisit: '2023-09-20',
    status: 'Inativo',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=3',
  },
  {
    id: '4',
    name: 'João Paulo Almeida',
    cpf: '456.789.012-33',
    email: 'joao.paulo@email.com',
    phone: '(11) 95432-1098',
    lastVisit: '2023-11-10',
    status: 'Ativo',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=4',
  },
  {
    id: '5',
    name: 'Beatriz Lima Gomes',
    cpf: '567.890.123-44',
    email: 'beatriz.lima@email.com',
    phone: '(11) 94321-0987',
    lastVisit: '2023-08-05',
    status: 'Inativo',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=5',
  },
]

export const mockAppointments: Appointment[] = [
  {
    id: '101',
    patientId: '1',
    patientName: 'Ana Silva Oliveira',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    duration: 30,
    type: 'Consulta de Rotina',
    status: 'Confirmado',
  },
  {
    id: '102',
    patientId: '2',
    patientName: 'Carlos Santos Ferreira',
    date: new Date().toISOString().split('T')[0],
    time: '10:30',
    duration: 45,
    type: 'Retorno',
    status: 'Pendente',
  },
  {
    id: '103',
    patientId: '4',
    patientName: 'João Paulo Almeida',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    duration: 60,
    type: 'Exame Clínico',
    status: 'Confirmado',
  },
  {
    id: '104',
    patientId: '5',
    patientName: 'Beatriz Lima Gomes',
    date: new Date().toISOString().split('T')[0],
    time: '16:00',
    duration: 30,
    type: 'Consulta Inicial',
    status: 'Cancelado',
  },
]

export const chartData = [
  { date: '01/10', consultas: 12 },
  { date: '05/10', consultas: 15 },
  { date: '10/10', consultas: 18 },
  { date: '15/10', consultas: 14 },
  { date: '20/10', consultas: 22 },
  { date: '25/10', consultas: 20 },
  { date: '30/10', consultas: 25 },
]
