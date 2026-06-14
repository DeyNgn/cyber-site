
import { WikiLayout } from "@/components/wiki/wiki-layout";
import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";

export default function WriteupPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const writeupsDir = path.join(process.cwd(), "src", "writeups");
    const filePath = path.join(writeupsDir, `${slug}.md`);

    if (!fs.existsSync(filePath)) {
        return (
            <WikiLayout activeSlug={slug}>
                <p>Writeup not found.</p>
            </WikiLayout>
        );
    }

    const content = fs.readFileSync(filePath, "utf8");

    return (
        <WikiLayout activeSlug={slug}>
            <article>
                <ReactMarkdown>{content}</ReactMarkdown>
            </article>
        </WikiLayout>
    );
}
