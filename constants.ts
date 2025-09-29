import { User, Role, Task, TaskStatus, TaskPriority, ChecklistItem, IncidentTypeDefinition } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'user-1', name: 'Admin', role: Role.Manager },
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `tech-${i + 1}`,
    name: `Técnico ${i + 1}`,
    role: Role.Technician,
  })),
];

export const INITIAL_INCIDENT_TYPES: IncidentTypeDefinition[] = [
  {
    name: 'Alumbrado',
    checklist: [
      { id: 1, text: 'Verificar punto de luz', checked: false },
      { id: 2, text: 'Revisar cableado', checked: false },
      { id: 3, text: 'Cambiar bombilla/LED si es necesario', checked: false },
      { id: 4, text: 'Comprobar funcionamiento correcto', checked: false },
    ],
  },
  {
    name: 'Jardinería',
    checklist: [
      { id: 1, text: 'Evaluar estado de la zona verde', checked: false },
      { id: 2, text: 'Realizar poda/desbroce', checked: false },
      { id: 3, text: 'Limpiar restos vegetales', checked: false },
      { id: 4, text: 'Verificar sistema de riego', checked: false },
    ],
  },
  {
    name: 'Vía Pública',
    checklist: [
      { id: 1, text: 'Inspeccionar desperfecto (bache, señal, etc.)', checked: false },
      { id: 2, text: 'Señalizar la zona si hay riesgo', checked: false },
      { id: 3, text: 'Realizar reparación provisional/definitiva', checked: false },
      { id: 4, text: 'Limpiar el área de trabajo', checked: false },
    ],
  },
  {
    name: 'Otro',
    checklist: [
        { id: 1, text: 'Documentar incidencia', checked: false },
        { id: 2, text: 'Realizar acciones pertinentes', checked: false },
    ]
  }
];

// Helper to generate a unique public ID
const generatePublicId = () => {
    const date = new Date();
    const datePart = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}`;
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `INC-${datePart}-${randomPart}`;
};


export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    publicId: generatePublicId(),
    title: 'Farola fundida en Plaza Mayor',
    description: 'La farola número 3 de la Plaza Mayor no enciende. Urgente.',
    status: TaskStatus.Pending,
    priority: TaskPriority.High,
    incidentType: 'Alumbrado',
    assignedTo: 'tech-1',
    zone: 'Centro',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: INITIAL_INCIDENT_TYPES.find(t => t.name === 'Alumbrado')?.checklist.map(item => ({...item})) || [],
    activityLog: [{ id: crypto.randomUUID(), timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), user: 'Admin', action: 'Tarea creada y asignada a Técnico 1' }],
    isPeriodic: false,
    createdBy: 'user-1'
  },
  {
    id: 'task-2',
    publicId: generatePublicId(),
    title: 'Poda de árboles en Parque del Sol',
    description: 'Realizar la poda anual de los plataneros del parque.',
    status: TaskStatus.InProgress,
    priority: TaskPriority.Medium,
    incidentType: 'Jardinería',
    assignedTo: 'tech-2',
    zone: 'Norte',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: INITIAL_INCIDENT_TYPES.find(t => t.name === 'Jardinería')?.checklist.map(item => ({...item, checked: item.id === 1})) || [],
    activityLog: [
        { id: crypto.randomUUID(), timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), user: 'Admin', action: 'Tarea creada y asignada a Técnico 2' },
        { id: crypto.randomUUID(), timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), user: 'Técnico 2', action: 'Tarea iniciada.' },
    ],
    isPeriodic: true,
    createdBy: 'user-1'
  },
  {
    id: 'task-3',
    publicId: generatePublicId(),
    title: 'Bache en Calle Real',
    description: 'Reporte ciudadano sobre un bache peligroso cerca del paso de cebra.',
    status: TaskStatus.PendingReview,
    priority: TaskPriority.High,
    incidentType: 'Vía Pública',
    zone: 'Centro',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: INITIAL_INCIDENT_TYPES.find(t => t.name === 'Vía Pública')?.checklist.map(item => ({...item})) || [],
    activityLog: [{ id: crypto.randomUUID(), timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), user: 'Ciudadano', action: 'Incidencia reportada.' }],
    isPeriodic: false,
    createdBy: 'Ciudadano'
  },
  {
    id: 'task-4',
    publicId: generatePublicId(),
    title: 'Material para evento de fiestas',
    description: 'Transportar vallas y escenario para el concierto del sábado.',
    status: TaskStatus.Pending,
    priority: TaskPriority.Medium,
    incidentType: 'Otro',
    assignedTo: 'tech-3',
    zone: 'Centro',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: INITIAL_INCIDENT_TYPES.find(t => t.name === 'Otro')?.checklist.map(item => ({...item})) || [],
    activityLog: [{ id: crypto.randomUUID(), timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), user: 'Departamento: Fiestas', action: 'Incidencia reportada.' }],
    isPeriodic: false,
    createdBy: 'Departamento',
    department: 'Fiestas'
  },
  {
    id: 'task-5',
    publicId: generatePublicId(),
    title: 'Revisión de fuente ornamental',
    description: 'La fuente del Parque de la Concordia no funciona, revisar motor.',
    status: TaskStatus.Completed,
    priority: TaskPriority.Low,
    incidentType: 'Vía Pública',
    assignedTo: 'tech-4',
    zone: 'Sur',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: INITIAL_INCIDENT_TYPES.find(t => t.name === 'Vía Pública')?.checklist.map(item => ({...item, checked: true})) || [],
    activityLog: [
      { id: crypto.randomUUID(), timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), user: 'Admin', action: 'Tarea creada y asignada a Técnico 4' },
      { id: crypto.randomUUID(), timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), user: 'Técnico 4', action: 'Tarea completada.' },
    ],
    isPeriodic: false,
    createdBy: 'user-1'
  },
];

export const INITIAL_ZONES: string[] = [...new Set(INITIAL_TASKS.map(t => t.zone).filter(Boolean) as string[])];
export const INITIAL_DEPARTMENTS: string[] = ['Cultura', 'Fiestas', 'Deportes', 'Urbanismo'];