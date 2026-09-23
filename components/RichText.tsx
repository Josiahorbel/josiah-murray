export function RichText({ text }: { text: string }) {
  if (text.includes("<")) {
    return (
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  }

  return (
    <div className="prose">
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>
  );
}
