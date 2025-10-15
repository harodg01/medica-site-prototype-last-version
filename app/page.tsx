import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Activity, QrCode, Mic, Shield, Users, FileText, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">MediCare</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#roles"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Roles
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <div className="flex items-center gap-3 ml-4">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="sm" className="rounded-full">
                  <Link href="/signup">Get Started</Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-6 lg:px-8 pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary/10 text-primary">
                Digital Healthcare Solution
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-balance leading-tight">
              We streamline patient care in the <span className="text-primary">Medical World</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-xl">
              A comprehensive digital platform for managing patient records, prescriptions, and medical data with
              intelligent QR-based access and voice notes.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="text-base px-8 h-12 rounded-full">
                <Link href="/signup">
                  Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base px-8 h-12 rounded-full bg-transparent">
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border bg-card">
              <div className="bg-muted/50 px-4 py-3 flex items-center gap-2 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 text-center text-xs text-muted-foreground">Patient Dashboard</div>
              </div>
              <div className="p-8 space-y-6 bg-gradient-to-br from-blue-50 to-sky-50 dark:from-blue-950/20 dark:to-sky-950/20">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="h-3 w-32 bg-foreground/10 rounded mb-2"></div>
                    <div className="h-2 w-24 bg-foreground/5 rounded"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/80 backdrop-blur rounded-xl p-4 border border-border/50">
                    <QrCode className="w-6 h-6 text-primary mb-2" />
                    <div className="h-2 w-16 bg-foreground/10 rounded"></div>
                  </div>
                  <div className="bg-background/80 backdrop-blur rounded-xl p-4 border border-border/50">
                    <Mic className="w-6 h-6 text-primary mb-2" />
                    <div className="h-2 w-16 bg-foreground/10 rounded"></div>
                  </div>
                </div>
                <div className="bg-background/80 backdrop-blur rounded-xl p-4 border border-border/50 space-y-2">
                  <div className="h-2 w-full bg-foreground/10 rounded"></div>
                  <div className="h-2 w-4/5 bg-foreground/5 rounded"></div>
                  <div className="h-2 w-3/5 bg-foreground/5 rounded"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      <section id="roles" className="border-t border-border/40 bg-muted/30 py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-balance">Built for Every Role</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Tailored experiences for doctors, nurses, and administrators
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-500/5 rounded-2xl transform group-hover:scale-105 transition-transform"></div>
              <div className="relative bg-background border border-border rounded-2xl p-8 space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Doctor</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Create comprehensive patient records with prescriptions, symptoms, voice notes, and generate QR codes
                  for instant access.
                </p>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-500/5 rounded-2xl transform group-hover:scale-105 transition-transform"></div>
              <div className="relative bg-background border border-border rounded-2xl p-8 space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <QrCode className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Nurse</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Scan patient QR codes to instantly view medical information, prescriptions, and listen to doctor's
                  voice instructions.
                </p>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-500/5 rounded-2xl transform group-hover:scale-105 transition-transform"></div>
              <div className="relative bg-background border border-border rounded-2xl p-8 space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Admin</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Monitor all system activities with comprehensive audit logs, manage users, and oversee patient data
                  with full control.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-balance">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Everything you need to manage patient care efficiently
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: FileText,
                title: "Patient Records",
                description: "Comprehensive digital records with medical history, prescriptions, and treatment plans",
              },
              {
                icon: QrCode,
                title: "QR Code System",
                description: "Generate and scan QR codes for instant patient data access anywhere, anytime",
              },
              {
                icon: Mic,
                title: "Voice Notes",
                description: "Record and attach voice instructions for seamless communication between staff",
              },
              {
                icon: Shield,
                title: "Audit Logging",
                description: "Complete activity tracking with timestamps for security and accountability",
              },
              {
                icon: Users,
                title: "Role Management",
                description: "Secure access control with permissions tailored to each user role",
              },
              {
                icon: Activity,
                title: "Real-Time Access",
                description: "Instant data synchronization for quick decision-making in critical moments",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-border/40 bg-muted/30 py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">
              Ready to Transform Your Healthcare Workflow?
            </h2>
            <p className="text-xl text-muted-foreground text-balance">
              Join healthcare professionals who trust our platform for efficient patient management
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button asChild size="lg" className="text-base px-8 h-12 rounded-full">
                <Link href="/signup">
                  Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base px-8 h-12 rounded-full bg-transparent">
                <Link href="/login">Sign In to Your Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold">MediCare</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 MediCare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
