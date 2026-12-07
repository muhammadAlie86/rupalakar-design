export function formatRichText(text = '') {
  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return escaped.replace(
    /\*\*(.+?)\*\*/g,
    '<strong class="font-semibold text-[#1E1E1E]">$1</strong>'
  );
}