
import { ReactNode } from "react";
import fs from "fs";
import path from "path";
import Link from "next/link";

export function WikiLayout({ children }: { children: ReactNode }) {
    const writeupsDir = path.join(process.cwd(), "src", "writeups");
    const filenames = fs.readdirSync(writeupsDir);

    return (
        <div className="flex min-h-screen w-full flex-col animate-fade-in bg-background">
            <div className="grid grid-cols-[240px_1fr] gap-8 p-8">
                <aside className="flex flex-col gap-4">
                    <h2 className="text-lg font-semibold">Writeups</h2>
                    <nav className="flex flex-col gap-2">
                        {filenames.map((filename) => {
                            const slug = filename.replace(/\.md$/, "");
                            const title = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                            return (
                                <Link key={slug} href={`/writeups/${slug}`} className="text-muted-foreground hover:text-foreground">
                                    {title}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>
                <main>
                    {children}
                </main>
            </div>
        </div>
    );
}
