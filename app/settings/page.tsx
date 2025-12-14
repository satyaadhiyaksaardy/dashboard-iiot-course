"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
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
  Bell,
  Volume2,
  Monitor,
  Shield,
  User,
  Palette,
  Wifi,
  Database,
  Save,
  RotateCcw,
  AlertTriangle,
  LogOut,
} from "lucide-react"
import { cn, getNavPath, getAssetPath } from "@/lib/utils"
import { mockNurses } from "@/lib/mock-data"
import { useAuth } from "@/components/auth-provider"

interface SettingsState {
  notifications: {
    criticalAlerts: boolean
    discomfortAlerts: boolean
    soundThreshold: number
    emailNotifications: boolean
    smsNotifications: boolean
    quietHours: boolean
    quietStart: string
    quietEnd: string
  }
  display: {
    theme: string
    refreshRate: number
    autoRefresh: boolean
    showConfidence: boolean
    compactMode: boolean
    highContrast: boolean
  }
  audio: {
    masterVolume: number
    criticalVolume: number
    alertSounds: boolean
    voiceAnnouncements: boolean
    soundProfile: string
  }
  system: {
    dataRetention: number
    backupFrequency: string
    maintenanceMode: boolean
    debugMode: boolean
    apiEndpoint: string
    updateChannel: string
  }
  profile: {
    name: string
    email: string
    phone: string
    role: string
    department: string
    shift: string
    language: string
    timezone: string
  }
}

export default function SettingsPage() {
  const { user, signOut } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push(getNavPath("/login"))
  }

  const [settings, setSettings] = useState<SettingsState>({
    notifications: {
      criticalAlerts: true,
      discomfortAlerts: true,
      soundThreshold: 70,
      emailNotifications: true,
      smsNotifications: false,
      quietHours: true,
      quietStart: "22:00",
      quietEnd: "06:00",
    },
    display: {
      theme: "dark",
      refreshRate: 5,
      autoRefresh: true,
      showConfidence: true,
      compactMode: false,
      highContrast: false,
    },
    audio: {
      masterVolume: 80,
      criticalVolume: 100,
      alertSounds: true,
      voiceAnnouncements: false,
      soundProfile: "professional",
    },
    system: {
      dataRetention: 30,
      backupFrequency: "daily",
      maintenanceMode: false,
      debugMode: false,
      apiEndpoint: "https://api.hush.com/v1",
      updateChannel: "stable",
    },
    profile: {
      name: "Amelia Chen",
      email: "amelia.chen@hospital.com",
      phone: "+1-555-0101",
      role: "Senior NICU Nurse",
      department: "Neonatal Intensive Care",
      shift: "day",
      language: "en",
      timezone: "America/Los_Angeles",
    },
  })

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

  const updateSetting = (category: keyof SettingsState, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
    setHasUnsavedChanges(true)
  }

  const saveSettings = () => {
    // Simulate API call
    setTimeout(() => {
      setHasUnsavedChanges(false)
      // Show success notification (could implement toast here)
    }, 1000)
  }

  const resetSettings = () => {
    setSettings({
      notifications: {
        criticalAlerts: true,
        discomfortAlerts: true,
        soundThreshold: 70,
        emailNotifications: true,
        smsNotifications: false,
        quietHours: true,
        quietStart: "22:00",
        quietEnd: "06:00",
      },
      display: {
        theme: "dark",
        refreshRate: 5,
        autoRefresh: true,
        showConfidence: true,
        compactMode: false,
        highContrast: false,
      },
      audio: {
        masterVolume: 80,
        criticalVolume: 100,
        alertSounds: true,
        voiceAnnouncements: false,
        soundProfile: "professional",
      },
      system: {
        dataRetention: 30,
        backupFrequency: "daily",
        maintenanceMode: false,
        debugMode: false,
        apiEndpoint: "https://api.hush.com/v1",
        updateChannel: "stable",
      },
      profile: {
        name: "Amelia Chen",
        email: "amelia.chen@hospital.com",
        phone: "+1-555-0101",
        role: "Senior NICU Nurse",
        department: "Neonatal Intensive Care",
        shift: "day",
        language: "en",
        timezone: "America/Los_Angeles",
      },
    })
    setHasUnsavedChanges(true)
  }

  const overallStatus = "calm"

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
          {hasUnsavedChanges && (
            <div className="flex items-center gap-2 text-amber-400 text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Unsaved changes</span>
            </div>
          )}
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
                { icon: Home, label: "Dashboard", href: "/" },
                { icon: BarChart3, label: "Analytics", href: "/analytics" },
                { icon: Users, label: "Infants", href: "/infants" },
                { icon: Settings, label: "Settings", href: "/settings" },
                { icon: HelpCircle, label: "Help", href: "/help" },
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
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-balance">System Settings</h2>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={resetSettings}
                className="glass-card border-border/20 hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button
                onClick={saveSettings}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={!hasUnsavedChanges}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>

          <Tabs defaultValue="notifications" className="space-y-6">
            <TabsList className="glass-card border-border/20 p-1">
              <TabsTrigger value="notifications" className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="display" className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                Display
              </TabsTrigger>
              <TabsTrigger value="audio" className="flex items-center gap-2">
                <Volume2 className="w-4 h-4" />
                Audio
              </TabsTrigger>
              <TabsTrigger value="system" className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                System
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Profile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="notifications" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Alert Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="critical-alerts">Critical Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications for critical status changes</p>
                    </div>
                    <Switch
                      id="critical-alerts"
                      checked={settings.notifications.criticalAlerts}
                      onCheckedChange={(value) => updateSetting('notifications', 'criticalAlerts', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="discomfort-alerts">Discomfort Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications for discomfort detection</p>
                    </div>
                    <Switch
                      id="discomfort-alerts"
                      checked={settings.notifications.discomfortAlerts}
                      onCheckedChange={(value) => updateSetting('notifications', 'discomfortAlerts', value)}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label>Sound Level Threshold</Label>
                      <p className="text-sm text-muted-foreground">
                        Alert when sound level exceeds {settings.notifications.soundThreshold} dB
                      </p>
                    </div>
                    <Slider
                      value={[settings.notifications.soundThreshold]}
                      onValueChange={(value) => updateSetting('notifications', 'soundThreshold', value[0])}
                      max={100}
                      min={30}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send alerts to your email address</p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={settings.notifications.emailNotifications}
                      onCheckedChange={(value) => updateSetting('notifications', 'emailNotifications', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="sms-notifications">SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                    </div>
                    <Switch
                      id="sms-notifications"
                      checked={settings.notifications.smsNotifications}
                      onCheckedChange={(value) => updateSetting('notifications', 'smsNotifications', value)}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label htmlFor="quiet-hours">Quiet Hours</Label>
                        <p className="text-sm text-muted-foreground">Reduce notification volume during specified hours</p>
                      </div>
                      <Switch
                        id="quiet-hours"
                        checked={settings.notifications.quietHours}
                        onCheckedChange={(value) => updateSetting('notifications', 'quietHours', value)}
                      />
                    </div>
                    
                    {settings.notifications.quietHours && (
                      <div className="grid grid-cols-2 gap-4 ml-6">
                        <div className="space-y-2">
                          <Label htmlFor="quiet-start">Start Time</Label>
                          <Input
                            id="quiet-start"
                            type="time"
                            value={settings.notifications.quietStart}
                            onChange={(e) => updateSetting('notifications', 'quietStart', e.target.value)}
                            className="glass-card border-border/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="quiet-end">End Time</Label>
                          <Input
                            id="quiet-end"
                            type="time"
                            value={settings.notifications.quietEnd}
                            onChange={(e) => updateSetting('notifications', 'quietEnd', e.target.value)}
                            className="glass-card border-border/20"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="display" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="w-5 h-5" />
                    Display Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Select
                      value={settings.display.theme}
                      onValueChange={(value) => updateSetting('display', 'theme', value)}
                    >
                      <SelectTrigger className="glass-card border-border/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label>Refresh Rate</Label>
                      <p className="text-sm text-muted-foreground">
                        Update data every {settings.display.refreshRate} seconds
                      </p>
                    </div>
                    <Slider
                      value={[settings.display.refreshRate]}
                      onValueChange={(value) => updateSetting('display', 'refreshRate', value[0])}
                      max={30}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="auto-refresh">Auto Refresh</Label>
                      <p className="text-sm text-muted-foreground">Automatically refresh data</p>
                    </div>
                    <Switch
                      id="auto-refresh"
                      checked={settings.display.autoRefresh}
                      onCheckedChange={(value) => updateSetting('display', 'autoRefresh', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="show-confidence">Show Confidence Scores</Label>
                      <p className="text-sm text-muted-foreground">Display AI confidence percentages</p>
                    </div>
                    <Switch
                      id="show-confidence"
                      checked={settings.display.showConfidence}
                      onCheckedChange={(value) => updateSetting('display', 'showConfidence', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="compact-mode">Compact Mode</Label>
                      <p className="text-sm text-muted-foreground">Use compact layout for more information</p>
                    </div>
                    <Switch
                      id="compact-mode"
                      checked={settings.display.compactMode}
                      onCheckedChange={(value) => updateSetting('display', 'compactMode', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="high-contrast">High Contrast</Label>
                      <p className="text-sm text-muted-foreground">Increase contrast for better visibility</p>
                    </div>
                    <Switch
                      id="high-contrast"
                      checked={settings.display.highContrast}
                      onCheckedChange={(value) => updateSetting('display', 'highContrast', value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audio" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5" />
                    Audio Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label>Master Volume</Label>
                      <p className="text-sm text-muted-foreground">
                        Overall system volume: {settings.audio.masterVolume}%
                      </p>
                    </div>
                    <Slider
                      value={[settings.audio.masterVolume]}
                      onValueChange={(value) => updateSetting('audio', 'masterVolume', value[0])}
                      max={100}
                      min={0}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label>Critical Alert Volume</Label>
                      <p className="text-sm text-muted-foreground">
                        Volume for critical alerts: {settings.audio.criticalVolume}%
                      </p>
                    </div>
                    <Slider
                      value={[settings.audio.criticalVolume]}
                      onValueChange={(value) => updateSetting('audio', 'criticalVolume', value[0])}
                      max={100}
                      min={0}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="alert-sounds">Alert Sounds</Label>
                      <p className="text-sm text-muted-foreground">Play audio alerts for notifications</p>
                    </div>
                    <Switch
                      id="alert-sounds"
                      checked={settings.audio.alertSounds}
                      onCheckedChange={(value) => updateSetting('audio', 'alertSounds', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="voice-announcements">Voice Announcements</Label>
                      <p className="text-sm text-muted-foreground">Text-to-speech for critical alerts</p>
                    </div>
                    <Switch
                      id="voice-announcements"
                      checked={settings.audio.voiceAnnouncements}
                      onCheckedChange={(value) => updateSetting('audio', 'voiceAnnouncements', value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sound-profile">Sound Profile</Label>
                    <Select
                      value={settings.audio.soundProfile}
                      onValueChange={(value) => updateSetting('audio', 'soundProfile', value)}
                    >
                      <SelectTrigger className="glass-card border-border/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="gentle">Gentle</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    System Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label>Data Retention</Label>
                      <p className="text-sm text-muted-foreground">
                        Keep data for {settings.system.dataRetention} days
                      </p>
                    </div>
                    <Slider
                      value={[settings.system.dataRetention]}
                      onValueChange={(value) => updateSetting('system', 'dataRetention', value[0])}
                      max={365}
                      min={7}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Backup Frequency</Label>
                    <Select
                      value={settings.system.backupFrequency}
                      onValueChange={(value) => updateSetting('system', 'backupFrequency', value)}
                    >
                      <SelectTrigger className="glass-card border-border/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                      <p className="text-sm text-muted-foreground">Temporarily disable non-essential features</p>
                    </div>
                    <Switch
                      id="maintenance-mode"
                      checked={settings.system.maintenanceMode}
                      onCheckedChange={(value) => updateSetting('system', 'maintenanceMode', value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="debug-mode">Debug Mode</Label>
                      <p className="text-sm text-muted-foreground">Enable detailed logging for troubleshooting</p>
                    </div>
                    <Switch
                      id="debug-mode"
                      checked={settings.system.debugMode}
                      onCheckedChange={(value) => updateSetting('system', 'debugMode', value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="api-endpoint">API Endpoint</Label>
                    <Input
                      id="api-endpoint"
                      value={settings.system.apiEndpoint}
                      onChange={(e) => updateSetting('system', 'apiEndpoint', e.target.value)}
                      className="glass-card border-border/20"
                      placeholder="https://api.hush.com/v1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="update-channel">Update Channel</Label>
                    <Select
                      value={settings.system.updateChannel}
                      onValueChange={(value) => updateSetting('system', 'updateChannel', value)}
                    >
                      <SelectTrigger className="glass-card border-border/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        <SelectItem value="stable">Stable</SelectItem>
                        <SelectItem value="beta">Beta</SelectItem>
                        <SelectItem value="alpha">Alpha</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    User Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="profile-name">Full Name</Label>
                      <Input
                        id="profile-name"
                        value={settings.profile.name}
                        onChange={(e) => updateSetting('profile', 'name', e.target.value)}
                        className="glass-card border-border/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profile-role">Role</Label>
                      <Input
                        id="profile-role"
                        value={settings.profile.role}
                        onChange={(e) => updateSetting('profile', 'role', e.target.value)}
                        className="glass-card border-border/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="profile-email">Email Address</Label>
                      <Input
                        id="profile-email"
                        type="email"
                        value={settings.profile.email}
                        onChange={(e) => updateSetting('profile', 'email', e.target.value)}
                        className="glass-card border-border/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profile-phone">Phone Number</Label>
                      <Input
                        id="profile-phone"
                        type="tel"
                        value={settings.profile.phone}
                        onChange={(e) => updateSetting('profile', 'phone', e.target.value)}
                        className="glass-card border-border/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profile-department">Department</Label>
                    <Input
                      id="profile-department"
                      value={settings.profile.department}
                      onChange={(e) => updateSetting('profile', 'department', e.target.value)}
                      className="glass-card border-border/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="profile-shift">Shift</Label>
                      <Select
                        value={settings.profile.shift}
                        onValueChange={(value) => updateSetting('profile', 'shift', value)}
                      >
                        <SelectTrigger className="glass-card border-border/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="glass-card">
                          <SelectItem value="day">Day (06:00 - 14:00)</SelectItem>
                          <SelectItem value="evening">Evening (14:00 - 22:00)</SelectItem>
                          <SelectItem value="night">Night (22:00 - 06:00)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profile-language">Language</Label>
                      <Select
                        value={settings.profile.language}
                        onValueChange={(value) => updateSetting('profile', 'language', value)}
                      >
                        <SelectTrigger className="glass-card border-border/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="glass-card">
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="zh">中文</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profile-timezone">Timezone</Label>
                    <Select
                      value={settings.profile.timezone}
                      onValueChange={(value) => updateSetting('profile', 'timezone', value)}
                    >
                      <SelectTrigger className="glass-card border-border/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time</SelectItem>
                        <SelectItem value="America/Chicago">Central Time</SelectItem>
                        <SelectItem value="America/New_York">Eastern Time</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}