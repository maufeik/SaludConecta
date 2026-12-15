import { readFileSync, writeFileSync } from 'node:fs';

interface AffixRule {
  strip: string;
  add: string;
  condition: RegExp;
}

function normalize(word: string): string {
  return word
    .replaceAll('·', '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

function parseAffix(affText: string) {
  const sfx = new Map<string, AffixRule[]>();
  const pfx = new Map<string, AffixRule[]>();

  for (const rawLine of affText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line.startsWith('SFX ') && !line.startsWith('PFX ')) continue;

    const parts = line.split(/\s+/);
    if (parts.length < 5) continue;

    const [kind, flag, stripRaw, addRaw, condRaw] = parts;
    if (stripRaw === 'Y' || stripRaw === 'N') continue; // capçalera del bloc

    const strip = stripRaw === '0' ? '' : stripRaw;
    const add = addRaw === '0' ? '' : addRaw.split('/')[0];

    try {
      const condition =
        condRaw === '.'
          ? /.*/
          : kind === 'SFX'
            ? new RegExp(`${condRaw}$`)
            : new RegExp(`^${condRaw}`);

      const map = kind === 'SFX' ? sfx : pfx;
      const list = map.get(flag) ?? [];
      list.push({ strip, add, condition });
      map.set(flag, list);
    } catch {
      // Ignora regles exòtiques no compatibles amb RegExp estàndard
    }
  }

  return { sfx, pfx };
}

const affText = readFileSync('node_modules/dictionary-ca/index.aff', 'utf8');
const dicText = readFileSync('node_modules/dictionary-ca/index.dic', 'utf8');
const { sfx, pfx } = parseAffix(affText);

const words = new Set<string>();
const addIfValid = (candidate: string) => {
  const clean = normalize(candidate);
  if (/^[A-Z]{5}$/.test(clean)) {
    words.add(clean);
  }
};

const lines = dicText.split(/\r?\n/);
for (let i = 1; i < lines.length; i += 1) {
  const token = lines[i].trim().split(/\s+/)[0];
  if (!token) continue;

  const [base, flags = ''] = token.split('/');
  if (!base || /^[A-ZÀ-Ü]/.test(base)) continue; // omet noms propis

  addIfValid(base);

  for (const flag of flags) {
    const sfxRules = sfx.get(flag);
    if (sfxRules) {
      for (const rule of sfxRules) {
        if (!rule.condition.test(base)) continue;
        const stemmed =
          rule.strip && base.endsWith(rule.strip)
            ? base.slice(0, -rule.strip.length)
            : base;
        addIfValid(stemmed + rule.add);
      }
    }

    const pfxRules = pfx.get(flag);
    if (pfxRules) {
      for (const rule of pfxRules) {
        if (!rule.condition.test(base)) continue;
        const stemmed =
          rule.strip && base.startsWith(rule.strip)
            ? base.slice(rule.strip.length)
            : base;
        addIfValid(rule.add + stemmed);
      }
    }
  }
}

const sorted = [...words].sort();
const output = `// Generat automàticament amb scripts/build-dict-ca.ts (${sorted.length} paraules)
export const VALID_WORDS_CA_5 = new Set<string>(
  '${sorted.join(' ')}'.split(' ')
);
`;

writeFileSync('src/data/dictionary-ca-5.ts', output, 'utf8');
console.log(`Diccionari generat: ${sorted.length} paraules catalanes de 5 lletres.`);