
import { ReactNode } from "react";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { Shield } from "lucide-react";

export function WikiLayout({ children, activeSlug }: { children: ReactNode, activeSlug?: string }) {
    const writeupsDir = path.join(process.cwd(), "src", "writeups");
    const filenames = fs.readdirSync(writeupsDir);

    return (
        <div className="flex min-h-screen w-full flex-col animate-fade-in bg-background">
            <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
                <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                    <Link href="/home" className="flex items-center gap-2 group">
                        <div className="bg-primary p-1.5 rounded-sm transition-transform group-hover:scale-110">
                            <Shield className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-xl font-bold tracking-tight">Dey Engineering</span>
                        </div>
                    </Link>
                    
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="/#services" className="hover:text-primary transition-colors">Services</Link>
                        <Link href="/research" className="hover:text-primary transition-colors text-muted-foreground underline-offset-4 hover:underline">Research Hub</Link>
                        <Link href="/#contact" className="hover:text-primary transition-colors">Contact Us</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Button className="hidden sm:flex font-semibold shadow-lg shadow-primary/20">
                            Assess Your CMMC Score
                        </Button>
                        <ModeToggle />
                    </div>
                </div>
            </header>
            <div className="grid grid-cols-[240px_1fr] gap-8 p-8">
                <aside className="flex flex-col gap-4 text-sidebar-foreground">
                    <h2 className="text-lg font-semibold text-foreground">Research Hub</h2>
                    <nav className="flex flex-col gap-2">
                        {filenames.map((filename) => {
                            const slug = filename.replace(/\.md$/, "");
                            const title = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                            const isActive = slug === activeSlug;
                            return (
                                <Link 
                                    key={slug} 
                                    href={`/research/${slug}`} 
                                    className={`${isActive ? 'text-sidebar-primary-foreground bg-sidebar-primary' : 'hover:text-foreground'} rounded-md p-2`}
                                >
                                    {title}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>
                <main className="prose dark:prose-invert">
                    {children}
                </main>
            </div>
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
                                <Link href="/research" className="hover:text-primary">Research Hub (Wiki)</Link>
                                <Link href="/research/siem-deployment" className="hover:text-primary">SIEM Tech Demo</Link>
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
