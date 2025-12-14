"use client"

import React, { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getAssetPath, getNavPath } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Home,
  BarChart3,
  Users,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Moon,
  Baby,
  AlertTriangle,
  Ear,
  UtensilsCrossed,
  Clock,
  LogOut,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { mockInfants, mockAlerts, simulateRealTimeUpdate, getCriticalInfants, type Infant, type Alert } from "@/lib/mock-data"
import { SoundLevelChart } from "@/components/sound-level-chart"
import { useAuth } from "@/components/auth-provider"


const statusColors = {
  calm: "glass-card glow-calm border-2",
  discomfort: "glass-card glow-discomfort border-2",
  critical: "glass-card glow-critical border-2",
  listening: "glass-card glow-listening border-2",
  hunger: "glass-card glow-discomfort border-2",
}

const statusIcons = {
  calm: Moon,
  discomfort: Baby,
  critical: AlertTriangle,
  listening: Ear,
  hunger: UtensilsCrossed,
}

const statusBadgeColors = {
  calm: "bg-[color:var(--status-calm)] text-white",
  discomfort: "bg-[color:var(--status-discomfort)] text-white",
  critical: "bg-[color:var(--status-critical)] text-white",
  listening: "bg-[color:var(--status-listening)] text-white",
  hunger: "bg-amber-500 text-white",
}

const PRIMARY_INFANT_ID = mockInfants[0]?.id || "B-05"
// Dashboard fetches live status through a same-origin proxy route to avoid browser CORS/mixed-content issues.
const SIMPLE_BACKEND_URL = "/api/live-status"

type BackendStatus = {
  device_id?: string
  timestamp?: number
  heart_rate?: number
  spo2?: number
  is_crying?: boolean
  cry_type?: string
  confidence?: number
  audio_energy?: number
  wifi_connected?: boolean
  free_memory?: number
  created_at?: string
}

export default function HushDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [infants, setInfants] = useState<Infant[]>(mockInfants)
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<Set<string>>(new Set())
  const [selectedInfant, setSelectedInfant] = useState<Infant | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    router.push(getNavPath("/login"))
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    const updateTimer = setInterval(() => {
      const update = simulateRealTimeUpdate()
      
      // Update sound levels and history for all infants
      setInfants(prev => prev.map(infant => {
        if (infant.id === PRIMARY_INFANT_ID) return infant

        // Add new sound level to history and keep last 60 points
        const baseLevel = infant.soundLevel
        const statusVariance = {
          calm: 8,
          discomfort: 15,
          critical: 20,
          listening: 12,
          hunger: 12,
        }
        
        const variance = statusVariance[infant.status]
        const randomVariation = (Math.random() - 0.5) * variance
        let newLevel = baseLevel + randomVariation
        
        // Add occasional spikes
        if (infant.status === 'critical' && Math.random() > 0.9) {
          newLevel += Math.random() * 15
        } else if (infant.status === 'discomfort' && Math.random() > 0.92) {
          newLevel += Math.random() * 10
        }
        
        newLevel = Math.max(20, Math.min(100, Math.round(newLevel)))
        const newHistory = [...infant.soundHistory.slice(1), newLevel]
        
        return {
          ...infant,
          soundLevel: newLevel,
          soundHistory: newHistory
        }
      }))
      
      // Randomly update an infant's status
      if (Math.random() > 0.85) {
        setInfants(prev => 
          prev.map(infant => 
            infant.id === PRIMARY_INFANT_ID
              ? infant
              : infant.id === update.infantId
                ? { ...infant, status: update.newStatus, lastAlert: update.previousStatus !== update.newStatus ? update.timestamp : infant.lastAlert }
                : infant
          )
        )
        
        // Add new alert if status changed to critical or discomfort
        if ((update.newStatus === 'critical' || update.newStatus === 'discomfort') && update.previousStatus !== update.newStatus) {
          const newAlert: Alert = {
            id: `alert-${Date.now()}`,
            time: update.timestamp,
            type: update.newStatus === 'critical' ? 'Pain Detected' : 'Discomfort Detected',
            severity: update.newStatus,
            infantId: update.infantId,
            message: update.newStatus === 'critical' ? 'High-intensity cry patterns detected' : 'Moderate discomfort patterns identified',
            acknowledged: false
          }
          setAlerts(prev => [newAlert, ...prev.slice(0, 9)]) // Keep last 10 alerts
        }
      }
    }, 8000) // Update every 8 seconds
    
    return () => clearInterval(updateTimer)
  }, [])

  // Pull live data for the first infant from the simple backend and keep other infants on mock data
  useEffect(() => {
    let cancelled = false
    const backendUrl = SIMPLE_BACKEND_URL

    const pullStatus = async () => {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 6000)
      try {
        const response = await fetch(backendUrl, { cache: "no-store", signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const data: BackendStatus = await response.json()
        if (!data || !data.device_id) return

        setInfants(prev => prev.map(infant => {
          if (infant.id !== PRIMARY_INFANT_ID) return infant

          const confidence = data.confidence == null
            ? infant.confidence
            : Math.max(0, Math.min(100, Math.round(data.confidence <= 1 ? data.confidence * 100 : data.confidence)))

          const soundLevel = data.audio_energy == null
            ? infant.soundLevel
            : Math.max(0, Math.round(data.audio_energy))

          const status = data.is_crying
            ? data.cry_type === "pain"
              ? "critical"
              : data.cry_type === "hunger"
                ? "hunger"
                : "discomfort"
            : "calm"

          const soundHistory = [...infant.soundHistory.slice(1), soundLevel]
          const lastAlert = data.is_crying
            ? data.cry_type
              ? `${data.cry_type} detected`
              : "Crying detected"
            : infant.lastAlert

          return {
            ...infant,
            status,
            soundLevel,
            soundHistory,
            confidence,
            heartRate: data.heart_rate ?? infant.heartRate,
            oxygenSaturation: data.spo2 ?? infant.oxygenSaturation,
            lastAlert,
          }
        }))
      } catch (error) {
        if (!cancelled) {
          console.error(`Failed to load live infant status from ${backendUrl}`, error)
        }
      } finally {
        clearTimeout(timeout)
      }
    }

    pullStatus()
    const interval = setInterval(pullStatus, 7000)
    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const criticalInfants = infants.filter((infant) => infant.status === "critical" || infant.status === "discomfort" || infant.status === "hunger")
  const calmCount = infants.filter((infant) => infant.status === "calm").length
  const discomfortCount = infants.filter((infant) => infant.status === "discomfort").length
  const hungerCount = infants.filter((infant) => infant.status === "hunger").length
  const criticalCount = infants.filter((infant) => infant.status === "critical").length
  const listeningCount = infants.filter((infant) => infant.status === "listening").length
  
  const acknowledgeAlert = (alertId: string) => {
    setAcknowledgedAlerts(prev => new Set([...prev, alertId]))
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ))
  };

  const overallStatus =
    criticalCount > 0
      ? "critical"
      : discomfortCount > 0 || hungerCount > 0
        ? "discomfort"
        : "calm";

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-card border-b border-border/20 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src="/logo-hush.svg"
                  alt="Hush Logo"
                  width={40}
                  height={40}
                  className="brightness-0 invert"
                />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                HUSH
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 glass-card px-4 py-2 rounded-lg">
            <Clock className="w-5 h-5 text-accent" />
            <div suppressHydrationWarning className="text-2xl font-mono font-bold text-foreground">{formatTime(currentTime)}</div>
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 glass-card px-3 py-2">
                  <div
                    className={cn(
                      "p-0.5 rounded-full",
                      overallStatus === "critical"
                        ? "bg-[color:var(--status-critical)]"
                        : overallStatus === "discomfort"
                          ? "bg-[color:var(--status-discomfort)]"
                          : "bg-[color:var(--status-calm)]",
                    )}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={getAssetPath("/diverse-nurses-team.png")} />
                      <AvatarFallback>AC</AvatarFallback>
                    </Avatar>
                  </div>
                  <span className="text-sm font-medium">
                    {user?.user_metadata?.full_name || user?.email || "Nurse Amelia Chen"}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="bottom" sideOffset={8} className="w-48 bg-card border-border" container={typeof document !== 'undefined' ? document.body : undefined}>
                <DropdownMenuItem onClick={() => router.push(getNavPath("/settings"))}>
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut} className="text-red-400 focus:text-red-400">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex pt-16">
          <aside
            className={cn(
              "fixed left-0 top-16 bottom-0 glass-sidebar transition-all duration-300 z-40 smooth-transition",
              sidebarCollapsed ? "w-16" : "w-64",
            )}
          >
            <div className="p-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="w-full justify-end mb-4 smooth-transition hover:bg-white/10"
              >
                {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </Button>

              <nav className="space-y-2">
                {[
                  { icon: Home, label: "Dashboard", href: getNavPath("/") },
                  { icon: BarChart3, label: "Analytics", href: getNavPath("/analytics") },
                  { icon: Users, label: "Infants", href: getNavPath("/infants") },
                  { icon: Settings, label: "Settings", href: getNavPath("/settings") },
                  { icon: HelpCircle, label: "Help", href: getNavPath("/help") },
                ].map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 smooth-transition hover:bg-white/10",
                      sidebarCollapsed && "justify-center",
                      pathname === item.href && "nav-button-active",
                    )}
                    onClick={() => item.href && router.push(item.href)}
                  >
                    <item.icon className="w-5 h-5" />
                    {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
                  </Button>
                ))}
              </nav>
            </div>
          </aside>

          <main className={cn("flex-1 p-6 transition-all duration-300", sidebarCollapsed ? "ml-16" : "ml-64")}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-7rem)]">
              <div className="lg:col-span-2">
                <Card className="h-full glass-card border-border/20">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-balance">Nursery Floor Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-6 h-full">
                      {infants.map((infant) => {
                        const StatusIcon = statusIcons[infant.status as keyof typeof statusIcons]
                        return (
                          <Tooltip key={infant.id}>
                            <TooltipTrigger asChild>
                              <Card
                                className={cn(
                                  "cursor-pointer smooth-transition hover:scale-105 hover:z-10 relative group",
                                  "hover:shadow-2xl hover:shadow-current/30 transform-gpu",
                                  statusColors[infant.status as keyof typeof statusColors],
                                )}
                                onClick={() => setSelectedInfant(infant)}
                              >
                                <CardContent className="p-6 text-center flex flex-col items-center justify-center h-full relative">
                                  <StatusIcon className="w-8 h-8 mb-3 text-current group-hover:scale-110 transition-transform" />
                                  <div className="text-lg font-bold text-foreground group-hover:text-white transition-colors">{infant.id}</div>
                                  <div className="text-sm text-muted-foreground mt-1 text-pretty group-hover:text-white/80 transition-colors">{infant.name}</div>
                                  
                                  {/* Real-time sound level indicator */}
                                  <div className="absolute top-2 right-2 group-hover:opacity-100 opacity-60 transition-opacity">
                                    <div className="text-xs font-mono text-foreground bg-black/20 px-2 py-1 rounded-md backdrop-blur-sm">
                                      {infant.soundLevel}dB
                                    </div>
                                  </div>
                                  
                                  {/* Confidence indicator */}
                                  <div className="absolute bottom-2 left-2 group-hover:opacity-100 opacity-60 transition-opacity">
                                    <div className="text-xs font-mono text-foreground bg-black/20 px-2 py-1 rounded-md backdrop-blur-sm">
                                      {infant.confidence}%
                                    </div>
                                  </div>
                                  
                                  {/* Alert indicator */}
                                  {infant.lastAlert && (
                                    <div className="absolute top-2 left-2">
                                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-sm glass-card border-border/20 p-4">
                              <div className="space-y-3">
                                <div className="font-semibold text-balance text-base">
                                  Infant ID: {infant.id} ({infant.name})
                                </div>
                                
                                <div className="flex items-center gap-2">
                                  <span className="text-sm">Current Status:</span>
                                  <Badge className={statusBadgeColors[infant.status as keyof typeof statusBadgeColors]}>
                                    {infant.status.toUpperCase()}: {
                                      infant.status === 'critical' ? 'Pain Detected' :
                                      infant.status === 'discomfort' ? 'Discomfort Detected' :
                                      infant.status === 'hunger' ? 'Hunger Detected' :
                                      infant.status === 'listening' ? 'Active Listening' :
                                      'Calm State'
                                    }
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  <div>
                                    <span className="text-muted-foreground">Confidence:</span>
                                    <div className="font-semibold text-accent">{infant.confidence}%</div>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Sound Level:</span>
                                    <div className="font-semibold font-mono">{infant.soundLevel} dB</div>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Bed:</span>
                                    <div className="font-semibold">{infant.bed}</div>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Nurse:</span>
                                    <div className="font-semibold text-xs">{infant.nurse}</div>
                                  </div>
                                </div>
                                
                                <div>
                                  <div className="text-xs text-muted-foreground mb-2">Sound Level History (Last 60 seconds)</div>
                                  <SoundLevelChart 
                                    soundHistory={infant.soundHistory}
                                    currentLevel={infant.soundLevel}
                                    status={infant.status}
                                  />
                                </div>
                                
                                {infant.lastAlert && (
                                  <div className="pt-2 border-t border-border/20">
                                    <div className="text-xs text-muted-foreground">Last Alert:</div>
                                    <div className="text-sm text-amber-400">{infant.lastAlert}</div>
                                  </div>
                                )}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full glass-card border-border/20">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-balance">Priority Queue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {criticalInfants.slice(0, 3).map((infant, index) => {
                        const StatusIcon = statusIcons[infant.status as keyof typeof statusIcons]
                        return (
                          <div
                            key={infant.id}
                            className={cn(
                              "p-4 glass-card rounded-lg smooth-transition",
                              index === 0 &&
                                infant.status === "critical" &&
                                "bg-gradient-to-r from-red-500/10 to-transparent",
                            )}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <StatusIcon className="w-4 h-4" />
                                <span className="font-semibold">{infant.id}</span>
                              </div>
                              <Badge className={statusBadgeColors[infant.status as keyof typeof statusBadgeColors]}>
                                {infant.status.toUpperCase()}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {infant.status === "critical" ? "Pain Detected" : "Discomfort Detected"}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">{infant.lastAlert}</div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2">
                <Card className="h-full glass-card border-border/20">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-balance">Live Alert Feed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative max-h-64 overflow-y-auto">
                      <div className="space-y-4">
                        {mockAlerts.map((alert, index) => {
                          const StatusIcon = statusIcons[alert.severity as keyof typeof statusIcons]
                          return (
                            <div key={index} className="relative flex items-start gap-4">
                              <div
                                className={cn(
                                  "relative z-10 w-12 h-12 rounded-full glass-card flex items-center justify-center border-2",
                                  alert.severity === "critical" &&
                                    "border-[color:var(--status-critical)] bg-[color:var(--status-critical)]/20",
                                  alert.severity === "discomfort" &&
                                    "border-[color:var(--status-discomfort)] bg-[color:var(--status-discomfort)]/20",
                                  alert.severity === "calm" &&
                                    "border-[color:var(--status-calm)] bg-[color:var(--status-calm)]/20",
                                  alert.severity === "listening" &&
                                    "border-[color:var(--status-listening)] bg-[color:var(--status-listening)]/20",
                                )}
                              >
                                <StatusIcon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 glass-card p-3 rounded-lg">
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="text-xs font-mono text-muted-foreground">[{alert.time}]</span>
                                  <Badge className={statusBadgeColors[alert.severity as keyof typeof statusBadgeColors]}>
                                    {alert.severity.toUpperCase()}
                                  </Badge>
                                </div>
                                <span className="text-sm text-pretty">
                                  {alert.infantId} - {alert.message}
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full glass-card border-border/20">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-balance">Overall Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 glass-card rounded-lg">
                        <div className="flex items-center justify-center mb-2">
                          <Users className="w-6 h-6 text-accent mr-2" />
                          <div className="text-2xl font-bold text-foreground">{infants.length}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">Total Infants</div>
                      </div>

                      <div className="text-center p-4 glass-card rounded-lg">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="rgba(255,255,255,0.1)"
                              strokeWidth="2"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="var(--status-calm)"
                              strokeWidth="2"
                              strokeDasharray={`${(calmCount / infants.length) * 100}, 100`}
                              className="smooth-transition"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold text-[color:var(--status-calm)]">{calmCount}</span>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">Calm</div>
                      </div>

                      <div className="text-center p-4 glass-card rounded-lg">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="rgba(255,255,255,0.1)"
                              strokeWidth="2"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="var(--status-discomfort)"
                              strokeWidth="2"
                              strokeDasharray={`${(discomfortCount / infants.length) * 100}, 100`}
                              className="smooth-transition"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold text-[color:var(--status-discomfort)]">
                              {discomfortCount}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">Needs Attention</div>
                      </div>

                      <div className="text-center p-4 glass-card rounded-lg">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="rgba(255,255,255,0.1)"
                              strokeWidth="2"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="var(--status-critical)"
                              strokeWidth="2"
                              strokeDasharray={`${(criticalCount / infants.length) * 100}, 100`}
                              className="smooth-transition"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold text-[color:var(--status-critical)]">
                              {criticalCount}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">Critical Alerts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>

        {/* Detailed Infant Modal */}
        {selectedInfant && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedInfant(null)} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card border border-border/20 rounded-lg">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {React.createElement(statusIcons[selectedInfant.status as keyof typeof statusIcons], {
                        className: "w-10 h-10 text-current"
                      })}
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse" 
                           style={{ backgroundColor: selectedInfant.status === 'critical' ? '#ef4444' : 
                                                    selectedInfant.status === 'discomfort' ? '#eab308' :
                                                    selectedInfant.status === 'listening' ? '#3b82f6' : '#22c55e' }} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-balance">{selectedInfant.name}</h3>
                      <p className="text-sm text-muted-foreground">ID: {selectedInfant.id} • Bed: {selectedInfant.bed}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedInfant(null)}
                    className="glass-card border-border/20 hover:bg-white/10"
                  >
                    ✕
                  </Button>
                </div>

                {/* Current Status */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={statusBadgeColors[selectedInfant.status as keyof typeof statusBadgeColors]}>
                      {selectedInfant.status.toUpperCase()}
                    </Badge>
                    <span className="text-lg font-semibold">
                      {selectedInfant.status === 'critical' ? 'Pain Detected - Immediate Attention Required' :
                       selectedInfant.status === 'discomfort' ? 'Discomfort Detected - Monitor Closely' :
                       selectedInfant.status === 'listening' ? 'Active Listening State - Normal Awareness' :
                       'Calm State - All Normal'}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    AI Confidence: {selectedInfant.confidence}% • Assigned Nurse: {selectedInfant.nurse}
                  </div>
                </div>

                {/* Vital Signs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="glass-card p-3 rounded-lg text-center">
                    <div className="text-2xl font-mono font-bold text-accent">{selectedInfant.soundLevel}</div>
                    <div className="text-xs text-muted-foreground">Sound Level (dB)</div>
                  </div>
                  <div className="glass-card p-3 rounded-lg text-center">
                    <div className="text-2xl font-mono font-bold text-blue-400">{selectedInfant.heartRate}</div>
                    <div className="text-xs text-muted-foreground">Heart Rate (BPM)</div>
                  </div>
                  <div className="glass-card p-3 rounded-lg text-center">
                    <div className="text-2xl font-mono font-bold text-green-400">{selectedInfant.oxygenSaturation}%</div>
                    <div className="text-xs text-muted-foreground">Oxygen Sat.</div>
                  </div>
                  <div className="glass-card p-3 rounded-lg text-center">
                    <div className="text-2xl font-mono font-bold text-purple-400">{selectedInfant.temperature}°C</div>
                    <div className="text-xs text-muted-foreground">Temperature</div>
                  </div>
                </div>

                {/* Sound Level Chart */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Real-time Sound Level Monitoring</h4>
                  <div className="glass-card p-4 rounded-lg">
                    <SoundLevelChart 
                      soundHistory={selectedInfant.soundHistory}
                      currentLevel={selectedInfant.soundLevel}
                      status={selectedInfant.status}
                      className="h-20"
                    />
                  </div>
                </div>

                {/* Medical Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Medical Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date of Birth:</span>
                        <span>{selectedInfant.dob}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Weight:</span>
                        <span>{selectedInfant.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gestational Age:</span>
                        <span>{selectedInfant.gestationalAge}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Blood Pressure:</span>
                        <span className="font-mono">{selectedInfant.bloodPressure}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Recent Activity</h4>
                    {selectedInfant.recentAlerts.length > 0 ? (
                      <div className="space-y-2">
                        {selectedInfant.recentAlerts.slice(0, 3).map((alert, index) => (
                          <div key={index} className="flex items-center justify-between p-2 glass-card rounded text-sm">
                            <div>
                              <div className="font-medium">{alert.type}</div>
                              <div className="text-xs text-muted-foreground">{alert.time}</div>
                            </div>
                            <Badge className={statusBadgeColors[alert.severity as keyof typeof statusBadgeColors]}>
                              {alert.severity.toUpperCase()}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        No recent alerts - All systems normal
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-border/20">
                  <Button variant="outline" className="glass-card border-border/20 hover:bg-white/10">
                    View Full History
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90">
                    Update Status
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}
