"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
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
  Book,
  MessageCircle,
  Phone,
  Mail,
  FileText,
  Video,
  Download,
  ExternalLink,
  Search,
  AlertCircle,
  CheckCircle,
  Info,
  Lightbulb,
  Zap,
  Shield,
  User,
  LogOut,
  Heart,
  Brain,
} from "lucide-react"
import { cn, getNavPath, getAssetPath } from "@/lib/utils"
import { useAuth } from "@/components/auth-provider"

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

interface Guide {
  id: string
  title: string
  description: string
  icon: any
  sections: Array<{
    title: string
    content: string
  }>
}

const mockFAQs: FAQ[] = [
  {
    id: "faq-1",
    question: "How accurate is the cry detection system?",
    answer: "Our AI-powered cry detection system has been trained on thousands of hours of NICU audio data and achieves 94% accuracy in distinguishing between different types of infant distress. The system continuously learns and improves from new data.",
    category: "system"
  },
  {
    id: "faq-2", 
    question: "What should I do when I receive a critical alert?",
    answer: "Critical alerts require immediate attention. First, acknowledge the alert in the system, then physically check on the infant. Assess their condition and provide appropriate care. Document any interventions taken in the system.",
    category: "alerts"
  },
  {
    id: "faq-3",
    question: "Can I customize alert thresholds for individual infants?",
    answer: "Yes, you can set individual thresholds in the infant's profile page. This allows you to customize sensitivity based on each infant's specific needs and medical condition.",
    category: "customization"
  },
  {
    id: "faq-4",
    question: "How does the sound level monitoring work?",
    answer: "Each infant bed is equipped with a high-precision microphone that continuously monitors ambient sound levels. The system filters out background noise and focuses on infant-specific audio patterns.",
    category: "system"
  },
  {
    id: "faq-5",
    question: "What data is stored and for how long?",
    answer: "The system stores audio analysis results, alert history, and vital signs data. Raw audio is processed in real-time and not stored. Data retention period can be configured in system settings (default: 30 days).",
    category: "data"
  },
  {
    id: "faq-6",
    question: "How do I acknowledge an alert?",
    answer: "Click on the alert notification or the alert icon next to the infant's status. This will mark the alert as acknowledged and stop audio notifications. Always physically check on the infant after acknowledging.",
    category: "alerts"
  }
]

const mockGuides: Guide[] = [
  {
    id: "guide-1",
    title: "Getting Started",
    description: "Learn the basics of using HUSH dashboard",
    icon: Book,
    sections: [
      {
        title: "Dashboard Overview",
        content: "The main dashboard provides a real-time view of all infants in the NICU. Each infant is represented by a card showing their current status, with color-coded indicators for quick assessment."
      },
      {
        title: "Navigation",
        content: "Use the sidebar to navigate between different sections: Dashboard (overview), Analytics (trends and data), Infants (detailed management), Settings (configuration), and Help (this section)."
      },
      {
        title: "Status Indicators",
        content: "Status colors: Green (Calm), Yellow (Discomfort), Red (Critical), Blue (Listening/Active). Each status is determined by AI analysis of cry patterns and sound levels."
      }
    ]
  },
  {
    id: "guide-2",
    title: "Understanding Alerts",
    description: "Learn how to respond to different types of alerts",
    icon: AlertCircle,
    sections: [
      {
        title: "Alert Types",
        content: "Critical alerts (red) require immediate attention. Discomfort alerts (yellow) suggest the infant may need care. Listening alerts (blue) indicate active but calm states."
      },
      {
        title: "Response Procedures",
        content: "1. Acknowledge the alert immediately 2. Physically assess the infant 3. Provide appropriate care 4. Document interventions 5. Monitor for resolution"
      },
      {
        title: "Alert Settings",
        content: "Customize alert thresholds in Settings > Notifications. You can adjust sound level thresholds, quiet hours, and notification preferences."
      }
    ]
  },
  {
    id: "guide-3",
    title: "Analytics & Trends",
    description: "Understand patterns and improve care",
    icon: BarChart3,
    sections: [
      {
        title: "Alert Volume Trends",
        content: "The line chart shows alert frequency over time, helping identify patterns in infant distress and care needs."
      },
      {
        title: "Distribution Analysis",
        content: "Pie charts show the distribution of different alert types, providing insights into common causes of infant distress."
      },
      {
        title: "Heatmap Visualization",
        content: "The activity heatmap shows when alerts are most common throughout the day and week, helping optimize staffing schedules."
      }
    ]
  },
  {
    id: "guide-4",
    title: "Best Practices",
    description: "Clinical guidelines and recommendations",
    icon: Heart,
    sections: [
      {
        title: "Response Times",
        content: "Critical alerts should be acknowledged within 30 seconds and responded to within 2 minutes. Discomfort alerts should be addressed within 5 minutes."
      },
      {
        title: "Documentation",
        content: "Always document interventions taken in response to alerts. This helps build better care patterns and improves the AI system's accuracy."
      },
      {
        title: "System Maintenance",
        content: "Regular calibration of audio sensors is important for accuracy. Report any technical issues immediately through the support system."
      }
    ]
  }
]

export default function HelpPage() {
  const { user, signOut } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("overview")
  const [supportForm, setSupportForm] = useState({
    name: "Amelia Chen",
    email: "amelia.chen@hospital.com",
    category: "technical",
    subject: "",
    message: ""
  })
  const pathname = usePathname()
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

  const filteredFAQs = mockFAQs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const submitSupportRequest = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log("Support request submitted:", supportForm)
    setSupportForm(prev => ({ ...prev, subject: "", message: "" }))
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
            <h2 className="text-3xl font-bold text-balance">Help & Support</h2>
            <div className="flex items-center gap-4">
              <Button className="glass-card border-border/20 hover:bg-white/10">
                <Phone className="w-4 h-4 mr-2" />
                Emergency: 911
              </Button>
              <Button className="glass-card border-border/20 hover:bg-white/10">
                <MessageCircle className="w-4 h-4 mr-2" />
                Live Chat
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="glass-card border-border/20 p-1">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="guides" className="flex items-center gap-2">
                <Book className="w-4 h-4" />
                User Guides
              </TabsTrigger>
              <TabsTrigger value="faq" className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                FAQ
              </TabsTrigger>
              <TabsTrigger value="support" className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Support
              </TabsTrigger>
              <TabsTrigger value="resources" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Resources
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="glass-card border-border/20 hover:scale-105 transition-transform cursor-pointer" onClick={() => setActiveTab("guides")}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Book className="w-5 h-5 text-blue-400" />
                      User Guides
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Step-by-step instructions for using HUSH dashboard features and responding to alerts.
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-border/20 hover:scale-105 transition-transform cursor-pointer" onClick={() => setActiveTab("faq")}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-green-400" />
                      Common Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Find answers to frequently asked questions about system operation and troubleshooting.
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-border/20 hover:scale-105 transition-transform cursor-pointer" onClick={() => setActiveTab("support")}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-purple-400" />
                      Get Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Contact our technical support team for assistance with technical issues or training.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    Quick Start
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">For New Users</h4>
                      <ol className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span>Review the dashboard overview and status indicators</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span>Configure notification preferences in Settings</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span>Practice acknowledging test alerts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span>Review response procedures with supervisor</span>
                        </li>
                      </ol>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">Emergency Procedures</h4>
                      <div className="space-y-3">
                        <div className="p-3 glass-card rounded-lg border border-red-500/20 bg-red-500/10">
                          <div className="flex items-center gap-2 text-red-400 font-semibold mb-1">
                            <AlertCircle className="w-4 h-4" />
                            Critical Alert Response
                          </div>
                          <p className="text-sm">Acknowledge immediately, assess infant, provide care, document actions</p>
                        </div>
                        <div className="p-3 glass-card rounded-lg border border-yellow-500/20 bg-yellow-500/10">
                          <div className="flex items-center gap-2 text-yellow-400 font-semibold mb-1">
                            <AlertCircle className="w-4 h-4" />
                            System Issues
                          </div>
                          <p className="text-sm">Report immediately, use backup monitoring, contact IT support</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="guides" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockGuides.map((guide) => (
                  <Card key={guide.id} className="glass-card border-border/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <guide.icon className="w-5 h-5 text-accent" />
                        {guide.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">{guide.description}</p>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible>
                        {guide.sections.map((section, index) => (
                          <AccordionItem key={index} value={`section-${index}`}>
                            <AccordionTrigger className="text-left">
                              {section.title}
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-sm text-muted-foreground">
                                {section.content}
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="faq" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Frequently Asked Questions</CardTitle>
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search FAQs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 glass-card border-border/20"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="space-y-2">
                    {filteredFAQs.map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id} className="glass-card rounded-lg px-4">
                        <AccordionTrigger className="text-left py-4">
                          <div className="flex items-start gap-3">
                            <Badge variant="outline" className="mt-1">
                              {faq.category}
                            </Badge>
                            <span>{faq.question}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {faq.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                  
                  {filteredFAQs.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No FAQs found matching your search.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="support" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card border-border/20">
                  <CardHeader>
                    <CardTitle>Contact Support</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Submit a support request for technical assistance or training needs.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitSupportRequest} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Name</label>
                          <Input
                            value={supportForm.name}
                            onChange={(e) => setSupportForm(prev => ({ ...prev, name: e.target.value }))}
                            className="glass-card border-border/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email</label>
                          <Input
                            type="email"
                            value={supportForm.email}
                            onChange={(e) => setSupportForm(prev => ({ ...prev, email: e.target.value }))}
                            className="glass-card border-border/20"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <select
                          value={supportForm.category}
                          onChange={(e) => setSupportForm(prev => ({ ...prev, category: e.target.value }))}
                          className="w-full p-3 glass-card border-border/20 rounded-lg bg-transparent"
                        >
                          <option value="technical">Technical Issue</option>
                          <option value="training">Training Request</option>
                          <option value="feature">Feature Request</option>
                          <option value="bug">Bug Report</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Subject</label>
                        <Input
                          value={supportForm.subject}
                          onChange={(e) => setSupportForm(prev => ({ ...prev, subject: e.target.value }))}
                          className="glass-card border-border/20"
                          placeholder="Brief description of your issue"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Message</label>
                        <Textarea
                          value={supportForm.message}
                          onChange={(e) => setSupportForm(prev => ({ ...prev, message: e.target.value }))}
                          className="glass-card border-border/20 min-h-[120px]"
                          placeholder="Please provide detailed information about your request..."
                        />
                      </div>

                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Submit Request
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  <Card className="glass-card border-border/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Phone className="w-5 h-5 text-green-400" />
                        Emergency Contacts
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 glass-card rounded-lg border border-red-500/20">
                        <div className="font-semibold text-red-400">Medical Emergency</div>
                        <div className="text-2xl font-mono">911</div>
                      </div>
                      <div className="p-3 glass-card rounded-lg">
                        <div className="font-semibold">IT Support Hotline</div>
                        <div className="text-lg font-mono">+1-555-TECH (8324)</div>
                        <div className="text-sm text-muted-foreground">Available 24/7</div>
                      </div>
                      <div className="p-3 glass-card rounded-lg">
                        <div className="font-semibold">HUSH Support</div>
                        <div className="text-lg font-mono">+1-555-CRYO (2796)</div>
                        <div className="text-sm text-muted-foreground">Mon-Fri 8AM-6PM PST</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-border/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-blue-400" />
                        Email Support
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-1">
                        <div className="font-medium">General Support</div>
                        <div className="text-sm text-accent">support@hush.com</div>
                      </div>
                      <div className="space-y-1">
                        <div className="font-medium">Technical Issues</div>
                        <div className="text-sm text-accent">technical@hush.com</div>
                      </div>
                      <div className="space-y-1">
                        <div className="font-medium">Training Requests</div>
                        <div className="text-sm text-accent">training@hush.com</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="resources" className="space-y-6">
              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Downloads & Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-blue-400" />
                        <span className="font-semibold">User Manual</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Complete guide to using HUSH dashboard
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>

                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <Video className="w-5 h-5 text-green-400" />
                        <span className="font-semibold">Training Videos</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Video tutorials for system operation
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Online
                      </Button>
                    </div>

                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        <span className="font-semibold">Safety Guidelines</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Clinical safety and compliance information
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>

                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <Brain className="w-5 h-5 text-yellow-400" />
                        <span className="font-semibold">AI Model Details</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Technical documentation about the AI system
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Read More
                      </Button>
                    </div>

                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <Lightbulb className="w-5 h-5 text-orange-400" />
                        <span className="font-semibold">Best Practices</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Clinical recommendations and tips
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>

                    <div className="p-4 glass-card rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-red-400" />
                        <span className="font-semibold">Release Notes</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Latest updates and feature changes
                      </p>
                      <Button size="sm" className="w-full glass-card border-border/20 hover:bg-white/10">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Online
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-border/20">
                <CardHeader>
                  <CardTitle>System Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="font-semibold text-muted-foreground mb-1">Version</div>
                      <div className="font-mono">v2.1.4</div>
                    </div>
                    <div>
                      <div className="font-semibold text-muted-foreground mb-1">Build</div>
                      <div className="font-mono">#20240204</div>
                    </div>
                    <div>
                      <div className="font-semibold text-muted-foreground mb-1">Last Updated</div>
                      <div>Feb 4, 2024</div>
                    </div>
                    <div>
                      <div className="font-semibold text-muted-foreground mb-1">License</div>
                      <div>Hospital Enterprise</div>
                    </div>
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