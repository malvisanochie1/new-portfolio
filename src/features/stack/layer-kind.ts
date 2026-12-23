import type { LayerKind } from './stack.types';

const KINDS: [LayerKind, RegExp][] = [
  ['data', /data|storage|schema|queue|booking|key protection/i],
  [
    'infrastructure',
    /gpu|network|build|deploy|publish|scheduled|filming|video engine|permission|test/i,
  ],
  ['interface', /app|site|state|motion|animation|scene|scroll|dashboard|template|editor/i],
];

/** Which engraving suits a tool, judged by the part it plays. */
export function layerKindFor(role: string): LayerKind {
  return KINDS.find(([, pattern]) => pattern.test(role))?.[0] ?? 'logic';
}
