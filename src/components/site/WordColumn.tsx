export function WordColumn({ text }: { text: string }) {
  return (
    <span className="word-column" aria-label={text}>
      {text
        .trim()
        .split(/\s+/u)
        .map((word, index) => (
          <span key={`${index}-${word}`} aria-hidden="true">
            {word}
          </span>
        ))}
    </span>
  );
}
