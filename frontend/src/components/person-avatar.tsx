import Image from "next/image";

const CJK_OR_KANA = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const LATIN_LETTER = /\p{Script=Latin}/u;
const WORD_CHAR = /[\p{Letter}\p{Number}]/u;

const AVATAR_PALETTES = [
  { bg: "#f4e2d6", fg: "#8c3222", border: "#d8b4a0" }, // terracotta seal
  { bg: "#e2ece1", fg: "#284f36", border: "#b2c8b0" }, // archival sage
  { bg: "#e2e8f0", fg: "#2a415c", border: "#b5c3d4" }, // indigo ink
  { bg: "#f4e9cf", fg: "#764e12", border: "#d6c192" }, // warm ochre
  { bg: "#efe2ea", fg: "#633250", border: "#cbb2c2" }, // muted plum
  { bg: "#e8e3d6", fg: "#3d3629", border: "#c4baa3" }, // warm slate
] as const;

export function avatarMonogram(rawName: string): { text: string; isLatin: boolean } {
  const trimmed = rawName.trim();
  if (!trimmed) return { text: "人", isLatin: false };

  const chars = Array.from(trimmed);
  const meaningful = chars.filter(ch => WORD_CHAR.test(ch));
  const first = meaningful[0] ?? chars[0];

  if (CJK_OR_KANA.test(first)) {
    return { text: meaningful.slice(0, 2).join(""), isLatin: false };
  }
  if (LATIN_LETTER.test(first)) {
    const letters = chars.filter(ch => LATIN_LETTER.test(ch));
    return { text: letters.slice(0, 2).join("").toUpperCase(), isLatin: true };
  }
  if (meaningful.length) return { text: meaningful.slice(0, 2).join(""), isLatin: false };
  const visible = chars.filter(ch => !/\s/.test(ch));
  return { text: visible.slice(0, 2).join("") || "人", isLatin: false };
}

function avatarPalette(name: string) {
  let hash = 2166136261;
  for (const ch of name.trim()) {
    hash ^= ch.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length];
}

export function PersonAvatar({ avatar, name, size = 80 }: { avatar: unknown; name: string; size?: number }) {
  const source = typeof avatar === "string" && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(avatar) ? avatar : null;
  const monogram = avatarMonogram(name);
  const palette = avatarPalette(name);
  const charCount = Array.from(monogram.text).length;
  const fontSize = Math.round(size * (charCount <= 1 ? 0.42 : monogram.isLatin ? 0.36 : 0.33));

  return <div
    className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-sm select-none"
    style={{
      width: size,
      height: size,
      backgroundColor: source ? "var(--tint)" : palette.bg,
      borderColor: source ? "var(--line)" : palette.border,
    }}>
    {source ? <Image src={source} alt={`${name}的头像`} width={size} height={size} unoptimized className="h-full w-full object-cover" />
      : <span
        aria-label={`${name}的默认头像`}
        role="img"
        className={`font-serif leading-none font-bold ${monogram.isLatin ? "tracking-[0.04em]" : "tracking-[-0.04em]"}`}
        style={{ fontSize, color: palette.fg }}>
        {monogram.text}
      </span>}
  </div>;
}
