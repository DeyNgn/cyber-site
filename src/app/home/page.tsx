
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ModeToggle } from "@/components/mode-toggle";
import { Shield, Lock, Cpu, ArrowRight, CheckCircle, Database, Network, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground selection:bg-primary/20">
      {/* 1. Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/home" className="flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-sm transition-transform group-hover:scale-110">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-bold tracking-tight">Dey Engineering</span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Defense Systems Architecture</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
            <Link href="#compliance" className="hover:text-primary transition-colors">CMMC Enclaves</Link>
            <Link href="#ai-secops" className="hover:text-primary transition-colors">AI SecOps</Link>
            <Link href="/writeups" className="hover:text-primary transition-colors text-muted-foreground underline-offset-4 hover:underline">Research Hub</Link>
          </nav>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <Button className="hidden sm:flex font-semibold shadow-lg shadow-primary/20">
              Assess Your CMMC Score
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32 border-b">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-[800px] flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                <Lock className="h-3 w-3" /> NIST SP 800-171 & CMMC 2.0 READY
              </div>
              <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter leading-tight">
                Operational Cybersecurity for <span className="text-primary">DoD Contractors.</span> <br />
                Audit-Ready CMMC Compliance.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[700px]">
                We design, deploy, and monitor FIPS-compliant cloud enclaves and zero-trust network infrastructure built to survive C3PAO audits and protect Controlled Unclassified Information (CUI).
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <Button size="lg" className="h-12 px-8 text-base font-semibold">
                  Secure Your Enclave <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 text-base font-semibold" asChild>
                  <Link href="/writeups">Review Our Stack</Link>
                </Button>
              </div>
            </div>
          </div>
          {/* Subtle decorative element */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        </section>

        {/* 3. Trust Grid / Core Value Metric */}
        <section className="py-12 bg-muted/30 border-b">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-background rounded-lg border shadow-sm">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">CMMC Level 2 Ready</h3>
                  <p className="text-sm text-muted-foreground mt-1">Aligned to NIST SP 800-171 Rev 2 strict controls for defense supply chains.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-background rounded-lg border shadow-sm">
                  <Network className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Zero-Trust Architecture</h3>
                  <p className="text-sm text-muted-foreground mt-1">Bounded network isolation and micro-segmentation for sensitive data boundaries.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-background rounded-lg border shadow-sm">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">AI-Powered Detection</h3>
                  <p className="text-sm text-muted-foreground mt-1">24/7 automated SecOps logging and anomaly signaling via proprietary ML pipelines.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Pillar Services Section */}
        <section id="services" className="py-24 border-b">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-[800px] mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Core Corporate Competencies</h2>
              <p className="text-muted-foreground text-lg">Hardware-hardened, software-defined security for high-stakes environments.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-primary transition-all duration-300 shadow-xl">
                <CardHeader>
                  <Database className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-2xl">Compliant Cloud Enclaves</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Isolate your contract boundary. We build secure, isolated cloud sandboxes utilizing FedRAMP High infrastructure (M365 GCC High / AWS GovCloud) to containerize CUI.
                  </p>
                  <p className="text-sm font-semibold">Keep 90% of your legacy network completely out of scope for expensive audits.</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-all duration-300 shadow-xl">
                <CardHeader>
                  <Lock className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-2xl">Zero-Trust Network Engineering</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Continuous identity verification and strict perimeter control. We implement secure remote access tunnels, hardened jump boxes, and explicit micro-segmentation.
                  </p>
                  <p className="text-sm font-semibold">No implicit trust, inside or outside the perimeter boundary.</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-all duration-300 shadow-xl">
                <CardHeader>
                  <Cpu className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-2xl">AI-Driven SecOps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Proactive threat hunting without the manual overhead. We deploy enterprise-grade log pipelines integrated with machine learning engines to detect lateral movement.
                  </p>
                  <p className="text-sm font-semibold">Automated defensive playbooks for immediate anomaly signaling.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 6. The Call to Action (CTA) Banner */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-[900px]">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6">
                The CMMC Phase 2 Rollout Begins Fall 2026. <br className="hidden md:block" />
                Is Your Supply Chain Protected?
              </h2>
              <p className="text-lg md:text-xl opacity-90 leading-relaxed mb-8 max-w-[700px]">
                Whether you need to secure a single bridge contract or completely overhaul your network boundary for a January 2027 audit, our technical team delivers fully documented, operational environments.
              </p>
              <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold shadow-2xl">
                Contact Our Engineering Team
              </Button>
            </div>
          </div>
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold tracking-tight">Dey Engineering</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                Advanced defense systems architecture specializing in DoD compliance and secure enclave orchestration. Secure communications via Signal or self-hosted portals available upon request.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Resources</h4>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/writeups" className="hover:text-primary">Research Hub (Wiki)</Link>
                <Link href="/writeups/siem-deployment" className="hover:text-primary">SIEM Tech Demo</Link>
                <Link href="#" className="hover:text-primary">Security Advisories</Link>
              </nav>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Compliance</h4>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <span className="text-xs">NIST SP 800-171 Compliance Ready</span>
                <span className="text-xs italic">CMMC Disclaimer: Consultation services are readiness-focused. Final audit must be performed by an official C3PAO.</span>
              </nav>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Dey Engineering. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms of Service</Link>
              <Link href="/" className="hover:text-primary underline">Secure Login Portal</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
