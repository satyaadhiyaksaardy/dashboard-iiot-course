"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Home,
  BarChart3,
  Users,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Clock,
  Calendar,
  User,
  LogOut,
} from "lucide-react"
import { cn, getNavPath, getAssetPath } from "@/lib/utils"
import { mockAnalyticsData } from "@/lib/mock-data"
import { useAuth } from "@/components/auth-provider"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"


const severityColors = {
  critical: "var(--status-critical)",
  discomfort: "var(--status-discomfort)",
  hunger: "var(--status-listening)",
}

export default function AnalyticsPage() {
  const { user, signOut } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [dateRange, setDateRange] = useState("24h")
  const router = useRouter()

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

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const getHeatmapColor = (value: number) => {
    const intensity = Math.min(value / 10, 1)
    return `rgba(34, 197, 94, ${0.2 + intensity * 0.8})`
  }

  return (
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
          <div className="text-2xl font-mono font-bold text-foreground">{formatTime(currentTime)}</div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 glass-card px-3 py-2">
                <div className="p-0.5 rounded-full bg-[color:var(--status-calm)]">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={getAssetPath("/diverse-nurses-team.png")} />
                    <AvatarFallback>AC</AvatarFallback>
                  </Avatar>
                </div>
                <span className="text-sm font-medium">{user?.user_metadata?.full_name || user?.email || "Nurse Amelia Chen"}</span>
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
                { icon: Home, label: "Dashboard", active: false, href: "/" },
                { icon: BarChart3, label: "Analytics", active: true, href: "/analytics" },
                { icon: Users, label: "Infants", href: "/infants" },
                { icon: Settings, label: "Settings", href: "/settings" },
                { icon: HelpCircle, label: "Help", href: "/help" },
              ].map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => item.href && router.push(item.href)}
                  className={cn(
                    "w-full justify-start gap-3 smooth-transition hover:bg-white/10",
                    sidebarCollapsed && "justify-center",
                    item.active && "nav-button-active",
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
                </Button>
              ))}
            </nav>
          </div>
        </aside>

        <main className={cn("flex-1 p-6 transition-all duration-300", sidebarCollapsed ? "ml-16" : "ml-64")}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-balance">Analytics & Trends</h2>
            <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-lg">
              <Calendar className="w-4 h-4 text-accent" />
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40 border-0 bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card">
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-10rem)]">
            <Card className="glass-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-balance">Alert Volume Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockAnalyticsData.alertVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.7)" />
                    <YAxis stroke="rgba(255,255,255,0.7)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: "8px",
                        backdropFilter: "blur(10px)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="critical"
                      stroke="var(--status-critical)"
                      strokeWidth={3}
                      dot={{ fill: "var(--status-critical)", strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="discomfort"
                      stroke="var(--status-discomfort)"
                      strokeWidth={3}
                      dot={{ fill: "var(--status-discomfort)", strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="listening"
                      stroke="var(--status-listening)"
                      strokeWidth={3}
                      dot={{ fill: "var(--status-listening)", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-balance">Alert Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={mockAnalyticsData.alertDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {mockAnalyticsData.alertDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(15, 23, 42, 0.9)",
                          border: "1px solid rgba(255,255,255,0.2)",
                          borderRadius: "8px",
                          backdropFilter: "blur(10px)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4">
                  {mockAnalyticsData.alertDistributionData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-muted-foreground">
                        {item.name} ({item.value}%)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-balance">Top 5 Active Infants</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnalyticsData.topInfantsData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="rgba(255,255,255,0.7)" />
                    <YAxis dataKey="id" type="category" stroke="rgba(255,255,255,0.7)" width={60} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: "8px",
                        backdropFilter: "blur(10px)",
                      }}
                    />
                    <Bar dataKey="alerts" radius={[0, 4, 4, 0]}>
                      {mockAnalyticsData.topInfantsData.map((entry, index) => (
                        <Cell key={`cell-${entry.id}-${index}`} fill={severityColors[entry.severity as keyof typeof severityColors] || "var(--status-discomfort)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-balance">Alert Activity Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <span>Hours:</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 24 }, (_, i) => (
                        <span key={i} className="w-4 text-center">
                          {i % 6 === 0 ? i : ""}
                        </span>
                      ))}
                    </div>
                  </div>
                  {mockAnalyticsData.heatmapData.map((dayData, dayIndex) => (
                    <div key={dayIndex} className="flex items-center gap-2">
                      <span className="w-8 text-xs text-muted-foreground">{dayData.day}</span>
                      <div className="flex gap-1">
                        {dayData.hours.map((value, hourIndex) => (
                          <div
                            key={hourIndex}
                            className="w-4 h-4 rounded-sm glass-card border border-border/20"
                            style={{ backgroundColor: getHeatmapColor(value) }}
                            title={`${dayData.day} ${hourIndex}:00 - ${value} alerts`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-4">
                    <span>Less</span>
                    <div className="flex gap-1">
                      {[0, 2, 4, 6, 8, 10].map((value) => (
                        <div
                          key={value}
                          className="w-3 h-3 rounded-sm"
                          style={{ backgroundColor: getHeatmapColor(value) }}
                        />
                      ))}
                    </div>
                    <span>More</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
