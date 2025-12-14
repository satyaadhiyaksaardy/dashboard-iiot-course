"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Home,
  BarChart3,
  Users,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  Plus,
  Eye,
  X,
  Clock,
  Calendar,
  Weight,
  Stethoscope,
  User,
  LogOut,
} from "lucide-react"
import { cn, getNavPath } from "@/lib/utils"
import { mockInfants, type Infant } from "@/lib/mock-data"
import { useAuth } from "@/components/auth-provider"


const statusBadgeColors = {
  calm: "bg-[color:var(--status-calm)] text-white",
  discomfort: "bg-[color:var(--status-discomfort)] text-white",
  critical: "bg-[color:var(--status-critical)] text-white",
  listening: "bg-[color:var(--status-listening)] text-white",
}

export default function InfantsPage() {
  const { user, signOut } = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedInfant, setSelectedInfant] = useState<Infant | null>(null)
  const [currentTime] = useState(new Date())
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push(getNavPath("/login"))
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const filteredInfants = mockInfants.filter((infant) => {
    const matchesSearch =
      infant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      infant.id.toLowerCase().includes(searchQuery.toLowerCase())

    if (activeFilter === "All") return matchesSearch
    if (activeFilter === "Critical Status") return matchesSearch && infant.status === "critical"
    if (activeFilter === "Needs Attention") return matchesSearch && infant.status === "discomfort"
    if (activeFilter === "Calm") return matchesSearch && infant.status === "calm"

    return matchesSearch
  })

  const overallStatus = mockInfants.some((i) => i.status === "critical")
    ? "critical"
    : mockInfants.some((i) => i.status === "discomfort")
      ? "discomfort"
      : "calm"

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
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
                    <AvatarImage src="/dashboard/diverse-nurses-team.png" />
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
        {/* Sidebar */}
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
                { icon: Home, label: "Dashboard", href: "/" },
                { icon: BarChart3, label: "Analytics", href: "/analytics" },
                { icon: Users, label: "Infants", active: true, href: "/infants" },
                { icon: Settings, label: "Settings", href: "/settings" },
                { icon: HelpCircle, label: "Help", href: "/help" },
              ].map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 smooth-transition hover:bg-white/10",
                    sidebarCollapsed && "justify-center",
                    item.active && "nav-button-active",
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

        {/* Main Content */}
        <main className={cn("flex-1 p-6 transition-all duration-300", sidebarCollapsed ? "ml-16" : "ml-64")}>
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-balance">Infant Directory</h2>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 glass-card border-border/20"
                />
              </div>
              <Button className="glass-card border-border/20 hover:bg-white/10">
                <Plus className="w-4 h-4 mr-2" />
                Add New Infant
              </Button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex gap-2 mb-6">
            {["All", "Critical Status", "Needs Attention", "Calm"].map((filter) => (
              <Button
                key={filter}
                variant="ghost"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "glass-card border-border/20 smooth-transition",
                  activeFilter === filter && "nav-button-active",
                )}
              >
                {filter}
              </Button>
            ))}
          </div>

          {/* Infants Table */}
          <Card className="glass-card border-border/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Infants ({filteredInfants.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/20">
                      <th className="text-left py-3 px-4 font-semibold">Infant ID</th>
                      <th className="text-left py-3 px-4 font-semibold">Name</th>
                      <th className="text-left py-3 px-4 font-semibold">Current Status</th>
                      <th className="text-left py-3 px-4 font-semibold">Bed/Room #</th>
                      <th className="text-left py-3 px-4 font-semibold">Assigned Nurse</th>
                      <th className="text-left py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInfants.map((infant) => (
                      <tr key={infant.id} className="border-b border-border/10 hover:bg-white/5 smooth-transition">
                        <td className="py-4 px-4 font-mono font-semibold">{infant.id}</td>
                        <td className="py-4 px-4">{infant.name}</td>
                        <td className="py-4 px-4">
                          <Badge className={statusBadgeColors[infant.status as keyof typeof statusBadgeColors]}>
                            {infant.status.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 font-mono">{infant.bed}</td>
                        <td className="py-4 px-4">{infant.nurse}</td>
                        <td className="py-4 px-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedInfant(infant)}
                            className="glass-card border-border/20 hover:bg-white/10"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Slide-Over Panel */}
      {selectedInfant && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedInfant(null)} />
          <div className="absolute right-0 top-0 h-full w-96 glass-card border-l border-border/20 transform transition-transform duration-300">
            <div className="p-6 h-full overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-balance">{selectedInfant.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono">ID: {selectedInfant.id}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedInfant(null)}
                  className="glass-card border-border/20 hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Medical Info */}
              <Card className="glass-card border-border/20 mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Medical Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-accent" />
                    <div>
                      <div className="text-sm text-muted-foreground">Date of Birth</div>
                      <div className="font-semibold">{selectedInfant.dob}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Weight className="w-4 h-4 text-accent" />
                    <div>
                      <div className="text-sm text-muted-foreground">Weight</div>
                      <div className="font-semibold">{selectedInfant.weight}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Stethoscope className="w-4 h-4 text-accent" />
                    <div>
                      <div className="text-sm text-muted-foreground">Gestational Age</div>
                      <div className="font-semibold">{selectedInfant.gestationalAge}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Alerts */}
              <Card className="glass-card border-border/20 mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedInfant.recentAlerts.length > 0 ? (
                    <div className="space-y-3">
                      {selectedInfant.recentAlerts.map((alert, index) => (
                        <div key={index} className="flex items-center justify-between p-3 glass-card rounded-lg">
                          <div>
                            <div className="font-semibold text-sm">{alert.type}</div>
                            <div className="text-xs text-muted-foreground">{alert.time}</div>
                          </div>
                          <Badge className={statusBadgeColors[alert.severity as keyof typeof statusBadgeColors]}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">No recent alerts</div>
                  )}
                </CardContent>
              </Card>

              {/* Alert Trend Chart */}
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="text-lg">24-Hour Alert Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-32 glass-card rounded-lg flex items-center justify-center text-sm text-muted-foreground">
                    Sparkline Chart (24h Alert Frequency)
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
