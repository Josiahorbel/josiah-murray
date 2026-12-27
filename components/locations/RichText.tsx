import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Renders copy containing **bold** and [label](/path) links. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = text.split(TOKEN).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <Link key={index} className="rich-link" href={link[2]}>
          {link[1]}
        </Link>
      );
    }
    return part;
  });

  return <>{parts}</>;
}

/** Keeps "DoP" capitalised inside lowercase headings. */
export function HeadingText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(DoP)/).map((part, index) =>
        part === "DoP" ? (
          <span key={index} className="keep-case">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
