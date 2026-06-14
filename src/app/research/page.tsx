
import { WikiLayout } from "@/components/wiki/wiki-layout";
import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";

export default function WriteupsPage() {
    const writeupsDir = path.join(process.cwd(), "src", "writeups");
    const filePath = path.join(writeupsDir, `welcome.md`);

    const content = fs.readFileSync(filePath, "utf8");

    return (
        <WikiLayout activeSlug="welcome">
            <article>
                <ReactMarkdown>{content}</ReactMarkdown>
            </article>
        </WikiLayout>
    );
}
