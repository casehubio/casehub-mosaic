import { readdirSync, readFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';

interface Alias {
  find: string;
  replacement: string;
}

export function generateMosaicAliases(projectRoot: string): Alias[] {
  const aliases: Alias[] = [];
  const dirs = ['components', 'packages'];

  for (const dir of dirs) {
    const base = resolve(projectRoot, dir);
    if (!existsSync(base)) continue;

    for (const entry of readdirSync(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const pkgPath = join(base, entry.name, 'package.json');
      if (!existsSync(pkgPath)) continue;

      const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
      const name: string | undefined = pkg.name;
      if (!name || !name.startsWith('@casehubio/mosaic-')) continue;

      const srcDir = join(base, entry.name, 'src');
      aliases.push({ find: name, replacement: srcDir });
    }
  }

  return aliases;
}
