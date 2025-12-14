export interface Infant {
  id: string
  name: string
  status: 'calm' | 'discomfort' | 'critical' | 'listening' | 'hunger'
  bed: string
  nurse: string
  dob: string
  weight: string
  gestationalAge: string
  temperature: number
  heartRate: number
  oxygenSaturation: number
  bloodPressure: string
  feedingSchedule: string[]
  medications: string[]
  recentAlerts: Alert[]
  soundLevel: number
  confidence: number
  lastAlert: string | null
  admissionDate: string
  parentContact: string
  soundHistory: number[] // Last 60 seconds of sound level data
}

export interface Alert {
  id: string
  time: string
  type: string
  severity: 'calm' | 'discomfort' | 'critical' | 'listening' | 'hunger'
  infantId: string
  message: string
  acknowledged: boolean
  nurseId?: string
}

export interface Nurse {
  id: string
  name: string
  email: string
  phone: string
  shift: 'day' | 'night' | 'evening'
  assignedInfants: string[]
  specializations: string[]
  status: 'active' | 'break' | 'offline'
}

export interface AnalyticsData {
  alertVolumeData: Array<{
    time: string
    critical: number
    discomfort: number
    hunger: number
    listening: number
  }>
  alertDistributionData: Array<{
    name: string
    value: number
    color: string
  }>
  topInfantsData: Array<{
    id: string
    name: string
    alerts: number
    severity: string
  }>
  heatmapData: Array<{
    day: string
    hours: number[]
  }>
}

// Mock Nurses Data
export const mockNurses: Nurse[] = [
  {
    id: "nurse-001",
    name: "Amelia Chen",
    email: "amelia.chen@hospital.com",
    phone: "+1-555-0101",
    shift: "day",
    assignedInfants: ["B-05", "A-03"],
    specializations: ["NICU", "Pediatric Care"],
    status: "active"
  },
  {
    id: "nurse-002", 
    name: "Sarah Kim",
    email: "sarah.kim@hospital.com",
    phone: "+1-555-0102",
    shift: "day",
    assignedInfants: ["C-11", "D-08"],
    specializations: ["NICU", "Critical Care"],
    status: "active"
  },
  {
    id: "nurse-003",
    name: "Michael Torres",
    email: "michael.torres@hospital.com", 
    phone: "+1-555-0103",
    shift: "evening",
    assignedInfants: ["B-12", "C-07"],
    specializations: ["NICU", "Respiratory Care"],
    status: "break"
  },
  {
    id: "nurse-004",
    name: "Lisa Wang",
    email: "lisa.wang@hospital.com",
    phone: "+1-555-0104", 
    shift: "night",
    assignedInfants: ["A-15", "D-02"],
    specializations: ["NICU", "Emergency Care"],
    status: "offline"
  }
]

// Enhanced Mock Infants Data
export const mockInfants: Infant[] = [
  {
    id: "B-05",
    name: "Joshua Tan",
    status: "critical",
    bed: "A-12",
    nurse: "Amelia Chen",
    dob: "2024-01-15",
    weight: "2.8 kg",
    gestationalAge: "34 weeks",
    temperature: 37.8,
    heartRate: 165,
    oxygenSaturation: 88,
    bloodPressure: "65/35",
    feedingSchedule: ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"],
    medications: ["Caffeine Citrate", "Vitamin D", "Iron Supplement"],
    admissionDate: "2024-01-15",
    parentContact: "+1-555-1001",
    soundLevel: 75,
    confidence: 92,
    lastAlert: "2 mins ago",
    soundHistory: [78, 82, 79, 75, 91, 88, 73, 76, 84, 77, 81, 85, 72, 80, 87, 74, 79, 83, 76, 82, 89, 71, 78, 86, 73, 81, 84, 77, 80, 88, 72, 79, 85, 74, 82, 87, 75, 81, 83, 76, 80, 86, 73, 79, 84, 77, 82, 88, 74, 81, 85, 76, 80, 87, 72, 79, 83, 75, 82, 86],
    recentAlerts: [
      {
        id: "alert-001",
        time: "14:32",
        type: "Pain Detected",
        severity: "critical",
        infantId: "B-05",
        message: "High-intensity cry patterns detected",
        acknowledged: false
      },
      {
        id: "alert-002", 
        time: "14:15",
        type: "Heart Rate Spike",
        severity: "discomfort",
        infantId: "B-05",
        message: "Heart rate elevated to 165 BPM",
        acknowledged: true,
        nurseId: "nurse-001"
      }
    ]
  },
  {
    id: "C-11",
    name: "Emma Rodriguez", 
    status: "discomfort",
    bed: "B-08",
    nurse: "Sarah Kim",
    dob: "2024-01-20",
    weight: "3.1 kg",
    gestationalAge: "36 weeks",
    temperature: 37.2,
    heartRate: 145,
    oxygenSaturation: 95,
    bloodPressure: "70/40",
    feedingSchedule: ["06:30", "09:30", "12:30", "15:30", "18:30", "21:30"],
    medications: ["Probiotics", "Vitamin D"],
    admissionDate: "2024-01-20",
    parentContact: "+1-555-1002",
    soundLevel: 62,
    confidence: 78,
    lastAlert: "5 mins ago",
    soundHistory: [58, 65, 61, 69, 57, 63, 71, 59, 66, 62, 68, 56, 64, 70, 58, 65, 61, 67, 59, 63, 72, 57, 66, 60, 68, 56, 64, 69, 58, 65, 61, 67, 57, 63, 71, 59, 66, 62, 68, 56, 64, 70, 58, 65, 61, 67, 59, 63, 72, 57, 66, 60, 68, 56, 64, 69, 58, 65, 61, 62],
    recentAlerts: [
      {
        id: "alert-003",
        time: "14:28",
        type: "Discomfort Detected", 
        severity: "discomfort",
        infantId: "C-11",
        message: "Moderate discomfort patterns identified",
        acknowledged: false
      }
    ]
  },
  {
    id: "A-03",
    name: "Liam Chen",
    status: "calm", 
    bed: "C-15",
    nurse: "Michael Torres",
    dob: "2024-01-18",
    weight: "2.9 kg",
    gestationalAge: "35 weeks",
    temperature: 36.8,
    heartRate: 135,
    oxygenSaturation: 97,
    bloodPressure: "68/38",
    feedingSchedule: ["07:00", "10:00", "13:00", "16:00", "19:00", "22:00"],
    medications: ["Vitamin D", "Folic Acid"],
    admissionDate: "2024-01-18",
    parentContact: "+1-555-1003",
    soundLevel: 45,
    confidence: 95,
    lastAlert: null,
    soundHistory: [42, 48, 44, 47, 41, 46, 49, 43, 47, 45, 48, 42, 46, 50, 44, 47, 43, 48, 41, 46, 49, 42, 47, 45, 48, 43, 46, 50, 44, 47, 41, 48, 42, 46, 49, 43, 47, 45, 48, 44, 46, 50, 42, 47, 43, 48, 41, 46, 49, 44, 47, 45, 48, 42, 46, 50, 43, 47, 44, 45],
    recentAlerts: []
  },
  {
    id: "D-08",
    name: "Sophia Kim",
    status: "listening",
    bed: "A-05", 
    nurse: "Lisa Wang",
    dob: "2024-01-22",
    weight: "3.2 kg",
    gestationalAge: "37 weeks",
    temperature: 36.9,
    heartRate: 130,
    oxygenSaturation: 98,
    bloodPressure: "72/42",
    feedingSchedule: ["06:45", "09:45", "12:45", "15:45", "18:45", "21:45"],
    medications: ["Vitamin D"],
    admissionDate: "2024-01-22",
    parentContact: "+1-555-1004",
    soundLevel: 52,
    confidence: 88,
    lastAlert: null,
    soundHistory: [49, 55, 51, 54, 48, 53, 56, 50, 54, 52, 55, 49, 53, 57, 51, 54, 50, 55, 48, 53, 56, 49, 54, 52, 55, 50, 53, 57, 51, 54, 48, 55, 49, 53, 56, 50, 54, 52, 55, 51, 53, 57, 49, 54, 50, 55, 48, 53, 56, 51, 54, 52, 55, 49, 53, 57, 50, 54, 51, 52],
    recentAlerts: []
  },
  {
    id: "B-12",
    name: "Noah Patel",
    status: "calm",
    bed: "D-03",
    nurse: "James Rodriguez", 
    dob: "2024-01-25",
    weight: "2.7 kg",
    gestationalAge: "33 weeks",
    temperature: 36.7,
    heartRate: 140,
    oxygenSaturation: 96,
    bloodPressure: "66/36",
    feedingSchedule: ["07:15", "10:15", "13:15", "16:15", "19:15", "22:15"],
    medications: ["Caffeine Citrate", "Vitamin D", "Calcium Supplement"],
    admissionDate: "2024-01-25", 
    parentContact: "+1-555-1005",
    soundLevel: 48,
    confidence: 91,
    lastAlert: null,
    soundHistory: [45, 51, 47, 50, 44, 49, 52, 46, 50, 48, 51, 45, 49, 53, 47, 50, 46, 51, 44, 49, 52, 45, 50, 48, 51, 46, 49, 53, 47, 50, 44, 51, 45, 49, 52, 46, 50, 48, 51, 47, 49, 53, 45, 50, 46, 51, 44, 49, 52, 47, 50, 48, 51, 45, 49, 53, 46, 50, 47, 48],
    recentAlerts: []
  },
  {
    id: "C-07",
    name: "Ava Johnson",
    status: "hunger",
    bed: "B-11",
    nurse: "Maria Garcia",
    dob: "2024-01-12",
    weight: "3.0 kg", 
    gestationalAge: "35 weeks",
    temperature: 37.1,
    heartRate: 150,
    oxygenSaturation: 94,
    bloodPressure: "69/39",
    feedingSchedule: ["06:15", "09:15", "12:15", "15:15", "18:15", "21:15"],
    medications: ["Iron Supplement", "Vitamin D"],
    admissionDate: "2024-01-12",
    parentContact: "+1-555-1006",
    soundLevel: 68,
    confidence: 82,
    lastAlert: "8 mins ago",
    soundHistory: [65, 72, 68, 71, 64, 69, 73, 66, 70, 68, 72, 65, 69, 74, 67, 70, 66, 71, 64, 68, 73, 65, 70, 68, 72, 66, 69, 74, 67, 70, 64, 71, 65, 68, 73, 66, 70, 68, 72, 67, 69, 74, 65, 70, 66, 71, 64, 68, 73, 67, 70, 68, 72, 65, 69, 74, 66, 70, 67, 68],
    recentAlerts: [
      {
        id: "alert-004",
        time: "14:20",
        type: "Hunger Detected",
        severity: "hunger", 
        infantId: "C-07",
        message: "Feeding needed soon",
        acknowledged: true,
        nurseId: "nurse-003"
      }
    ]
  },
  {
    id: "A-15",
    name: "Oliver Smith",
    status: "calm",
    bed: "C-09",
    nurse: "James Rodriguez",
    dob: "2024-01-28",
    weight: "3.3 kg",
    gestationalAge: "38 weeks",
    temperature: 36.6,
    heartRate: 125,
    oxygenSaturation: 99,
    bloodPressure: "74/44",
    feedingSchedule: ["07:30", "10:30", "13:30", "16:30", "19:30", "22:30"],
    medications: ["Vitamin D"],
    admissionDate: "2024-01-28",
    parentContact: "+1-555-1007",
    soundLevel: 42,
    confidence: 89,
    lastAlert: null,
    soundHistory: [39, 45, 41, 44, 38, 43, 46, 40, 44, 42, 45, 39, 43, 47, 41, 44, 40, 45, 38, 43, 46, 39, 44, 42, 45, 40, 43, 47, 41, 44, 38, 45, 39, 43, 46, 40, 44, 42, 45, 41, 43, 47, 39, 44, 40, 45, 38, 43, 46, 41, 44, 42, 45, 39, 43, 47, 40, 44, 41, 42],
    recentAlerts: []
  },
  {
    id: "D-02", 
    name: "Isabella Lee",
    status: "calm",
    bed: "A-18",
    nurse: "Lisa Wang",
    dob: "2024-01-30",
    weight: "2.6 kg",
    gestationalAge: "32 weeks",
    temperature: 36.8,
    heartRate: 145,
    oxygenSaturation: 96,
    bloodPressure: "64/34",
    feedingSchedule: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
    medications: ["Caffeine Citrate", "Vitamin D", "Surfactant"],
    admissionDate: "2024-01-30",
    parentContact: "+1-555-1008",
    soundLevel: 46,
    confidence: 93,
    lastAlert: null,
    soundHistory: [43, 49, 45, 48, 42, 47, 50, 44, 48, 46, 49, 43, 47, 51, 45, 48, 44, 49, 42, 47, 50, 43, 48, 46, 49, 44, 47, 51, 45, 48, 42, 49, 43, 47, 50, 44, 48, 46, 49, 45, 47, 51, 43, 48, 44, 49, 42, 47, 50, 45, 48, 46, 49, 43, 47, 51, 44, 48, 45, 46],
    recentAlerts: []
  }
]

// Enhanced Mock Alerts Data
export const mockAlerts: Alert[] = [
  {
    id: "alert-005",
    time: "14:32:10",
    type: "Pain Detected",
    severity: "critical",
    infantId: "B-05",
    message: "High-intensity cry patterns detected",
    acknowledged: false
  },
  {
    id: "alert-006", 
    time: "14:30:45",
    type: "Discomfort Detected",
    severity: "discomfort",
    infantId: "C-11",
    message: "Moderate discomfort patterns identified",
    acknowledged: false
  },
  {
    id: "alert-007",
    time: "14:28:22", 
    type: "Hunger Detected",
    severity: "hunger",
    infantId: "C-07",
    message: "Feeding needed soon",
    acknowledged: true,
    nurseId: "nurse-003"
  },
  {
    id: "alert-008",
    time: "14:25:15",
    type: "Feeding Alert",
    severity: "discomfort", 
    infantId: "C-07", 
    message: "Feeding-related discomfort detected",
    acknowledged: true,
    nurseId: "nurse-003"
  },
  {
    id: "alert-009",
    time: "14:22:08",
    type: "Active Listening State",
    severity: "listening",
    infantId: "D-08",
    message: "Infant showing active listening behaviors", 
    acknowledged: true,
    nurseId: "nurse-004"
  }
]

// Analytics Mock Data
export const mockAnalyticsData: AnalyticsData = {
  alertVolumeData: [
    { time: "00:00", critical: 2, discomfort: 5, hunger: 8, listening: 3 },
    { time: "04:00", critical: 1, discomfort: 3, hunger: 12, listening: 2 },
    { time: "08:00", critical: 4, discomfort: 8, hunger: 15, listening: 5 },
    { time: "12:00", critical: 3, discomfort: 6, hunger: 18, listening: 4 },
    { time: "16:00", critical: 5, discomfort: 9, hunger: 14, listening: 6 },
    { time: "20:00", critical: 2, discomfort: 4, hunger: 10, listening: 3 }
  ],
  alertDistributionData: [
    { name: "Hunger", value: 45, color: "var(--status-listening)" },
    { name: "Discomfort", value: 30, color: "var(--status-discomfort)" },
    { name: "Critical", value: 15, color: "var(--status-critical)" },
    { name: "Calm", value: 10, color: "var(--status-calm)" }
  ],
  topInfantsData: [
    { id: "B-05", name: "Joshua Tan", alerts: 24, severity: "critical" },
    { id: "C-11", name: "Emma Rodriguez", alerts: 18, severity: "discomfort" },
    { id: "C-07", name: "Ava Johnson", alerts: 15, severity: "discomfort" },
    { id: "A-03", name: "Liam Chen", alerts: 12, severity: "hunger" },
    { id: "D-08", name: "Sophia Kim", alerts: 8, severity: "listening" }
  ],
  heatmapData: [
    { day: "Mon", hours: [2, 1, 0, 1, 3, 4, 6, 8, 5, 4, 3, 5, 7, 6, 4, 3, 5, 8, 6, 4, 3, 2, 1, 1] },
    { day: "Tue", hours: [1, 0, 1, 2, 4, 5, 7, 9, 6, 5, 4, 6, 8, 7, 5, 4, 6, 9, 7, 5, 4, 3, 2, 1] },
    { day: "Wed", hours: [2, 1, 1, 3, 5, 6, 8, 10, 7, 6, 5, 7, 9, 8, 6, 5, 7, 10, 8, 6, 5, 4, 3, 2] },
    { day: "Thu", hours: [1, 1, 0, 2, 4, 5, 7, 9, 6, 5, 4, 6, 8, 7, 5, 4, 6, 9, 7, 5, 4, 3, 2, 1] },
    { day: "Fri", hours: [3, 2, 1, 4, 6, 7, 9, 11, 8, 7, 6, 8, 10, 9, 7, 6, 8, 11, 9, 7, 6, 5, 4, 3] },
    { day: "Sat", hours: [2, 1, 1, 3, 5, 6, 8, 10, 7, 6, 5, 7, 9, 8, 6, 5, 7, 10, 8, 6, 5, 4, 3, 2] },
    { day: "Sun", hours: [1, 0, 0, 2, 3, 4, 6, 8, 5, 4, 3, 5, 7, 6, 4, 3, 5, 8, 6, 4, 3, 2, 1, 1] }
  ]
}


// Utility functions for data manipulation
export const getInfantById = (id: string): Infant | undefined => {
  return mockInfants.find(infant => infant.id === id)
}

export const getNurseById = (id: string): Nurse | undefined => {
  return mockNurses.find(nurse => nurse.id === id)
}

export const getAlertsByInfantId = (infantId: string): Alert[] => {
  return mockAlerts.filter(alert => alert.infantId === infantId)
}

export const getCriticalInfants = (): Infant[] => {
  return mockInfants.filter(infant => infant.status === 'critical' || infant.status === 'discomfort' || infant.status === 'hunger')
}

export const getInfantsByStatus = (status: string): Infant[] => {
  if (status === 'All') return mockInfants
  if (status === 'Critical Status') return mockInfants.filter(i => i.status === 'critical')
  if (status === 'Needs Attention') return mockInfants.filter(i => i.status === 'discomfort')
  if (status === 'Calm') return mockInfants.filter(i => i.status === 'calm')
  if (status === 'Listening') return mockInfants.filter(i => i.status === 'listening')
   if (status === 'Hunger') return mockInfants.filter(i => i.status === 'hunger')
  return mockInfants
}

export const simulateRealTimeUpdate = () => {
  const infant = mockInfants[Math.floor(Math.random() * mockInfants.length)]
  const statuses: Array<'calm' | 'discomfort' | 'critical' | 'listening' | 'hunger'> = ['calm', 'discomfort', 'critical', 'listening', 'hunger']
  const newStatus = statuses[Math.floor(Math.random() * statuses.length)]
  
  return {
    infantId: infant.id,
    previousStatus: infant.status,
    newStatus,
    timestamp: new Date().toLocaleTimeString()
  }
}