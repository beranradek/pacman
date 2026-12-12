/** The original level files are Windows-1250 (Czech Windows) encoded. */
const CODEPAGE = 'windows-1250';

/**
 * Decodes the bytes of a .lvl file: Windows-1250 like the original, but UTF-8 when the file has a UTF-8 BOM or
 * is valid UTF-8 with non-ASCII letters (maps saved by today's editors; Czech Windows-1250 text is almost never
 * valid UTF-8).
 */
export function decodeLevelBytes(bytes: ArrayBuffer | Uint8Array): string {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (data[0] === 0xef && data[1] === 0xbb && data[2] === 0xbf) return new TextDecoder('utf-8').decode(data.subarray(3));
  if (data.some((byte) => byte >= 0x80)) {
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(data);
    } catch {
      // Not UTF-8: the original encoding.
    }
  }
  return new TextDecoder(CODEPAGE).decode(data);
}

let encodeTable: Map<string, number> | null = null;

/** Character -> byte table built from the platform decoder, so it matches decodeLevelBytes exactly. */
function table(): Map<string, number> {
  if (!encodeTable) {
    const decoder = new TextDecoder(CODEPAGE);
    encodeTable = new Map();
    for (let byte = 0; byte < 256; byte++) {
      const ch = decoder.decode(new Uint8Array([byte]));
      if (ch !== '�' && !encodeTable.has(ch)) encodeTable.set(ch, byte);
    }
  }
  return encodeTable;
}

/** Characters of `text` that Windows-1250 cannot store (empty when the text can be saved). */
export function unencodableCharacters(text: string): string[] {
  const map = table();
  return [...new Set([...text].filter((ch) => !map.has(ch)))];
}

/** Encodes level text as Windows-1250 bytes; throws when a character cannot be stored. */
export function encodeLevelText(text: string): Uint8Array {
  const map = table();
  const chars = [...text];
  return Uint8Array.from(chars, (ch) => {
    const byte = map.get(ch);
    if (byte === undefined) throw new RangeError(`Character "${ch}" cannot be stored in a Windows-1250 level file.`);
    return byte;
  });
}
