/**
 * A section heading in two colours: the opening in the heading's own colour,
 * the close in brand blue. The words and their order are untouched, so it reads
 * as one sentence to a screen reader and a crawler.
 *
 * Where it turns is decided here rather than at each heading: after the first
 * sentence, else after the last comma or colon, else the closing words.
 */
export function TwoTone({ text, dark = false }: { text: string; dark?: boolean }) {
  const at = turn(text);
  if (at === 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}{" "}
      <span className={dark ? "text-th-glow-text" : "text-th-link"}>{text.slice(at + 1)}</span>
    </>
  );
}

/** Index of the space the colour changes at, or 0 to leave the text whole. */
export function turn(text: string): number {
  const sentence = text.search(/[.?!] (?=\S)/);
  if (sentence > 0) return sentence + 1;
  const pause = Math.max(text.lastIndexOf(", "), text.lastIndexOf(": "));
  if (pause > 0) return pause + 1;
  const words = text.split(" ");
  if (words.length < 3) return 0;
  // A third of the words, two at least, then back to a word that can open a phrase.
  let tail = Math.max(2, Math.round(words.length / 3));
  const opener = /^(in|on|of|for|to|with|from|before|we|a|an|the|every|and)$/i;
  while (tail < words.length - 1 && tail < 5 && opener.test(words[words.length - tail - 1] ?? "")) tail += 1;
  return words.slice(0, words.length - tail).join(" ").length;
}
