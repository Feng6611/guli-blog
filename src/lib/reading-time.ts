/** Rough reading time for mixed Latin + CJK (blog-style). */
export function estimateReadingMinutes(markdownBody: string): number {
  const text = markdownBody
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const latinWords = text.split(/\s+/).filter((w) => /[a-zA-Z]/.test(w)).length;
  const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || [])
    .length;

  const minutes = Math.ceil(latinWords / 220 + cjk / 450);
  return Math.max(1, minutes);
}
