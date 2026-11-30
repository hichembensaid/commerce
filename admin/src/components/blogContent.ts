type BlockNode = { type?: string; text?: string; level?: number; format?: string; children?: BlockNode[] };

function plainText(node: BlockNode): string {
  if (typeof node.text === 'string') return node.text;
  return (node.children ?? []).map(plainText).join('');
}

const textNode = (text: string) => ({ type: 'text', text });

// Conversion simplifiée entre les blocs Strapi et un texte de type Markdown (## titre, - liste, > citation).
export function blocksToText(value: unknown): string {
  if (!Array.isArray(value)) return '';
  return (value as BlockNode[]).map((block) => {
    if (block.type === 'heading') return `${'#'.repeat(Math.min(Math.max(block.level ?? 2, 1), 6))} ${plainText(block)}`;
    if (block.type === 'quote') return `> ${plainText(block)}`;
    if (block.type === 'list') {
      return (block.children ?? [])
        .map((item, index) => `${block.format === 'ordered' ? `${index + 1}.` : '-'} ${plainText(item)}`)
        .join('\n');
    }
    return plainText(block);
  }).join('\n\n');
}

export function textToBlocks(text: string) {
  return text.split(/\r?\n\s*\n/).map((chunk) => chunk.trim()).filter(Boolean).map((chunk) => {
    const lines = chunk.split(/\r?\n/).map((line) => line.trim());
    const heading = lines.length === 1 ? /^(#{1,6})\s+(.+)$/.exec(lines[0]) : null;
    if (heading) return { type: 'heading', level: heading[1].length, children: [textNode(heading[2])] };
    if (lines.every((line) => /^[-*]\s+/.test(line))) {
      return { type: 'list', format: 'unordered', children: lines.map((line) => ({ type: 'list-item', children: [textNode(line.replace(/^[-*]\s+/, ''))] })) };
    }
    if (lines.every((line) => /^\d+\.\s+/.test(line))) {
      return { type: 'list', format: 'ordered', children: lines.map((line) => ({ type: 'list-item', children: [textNode(line.replace(/^\d+\.\s+/, ''))] })) };
    }
    if (lines.every((line) => /^>\s?/.test(line))) {
      return { type: 'quote', children: [textNode(lines.map((line) => line.replace(/^>\s?/, '')).join('\n'))] };
    }
    return { type: 'paragraph', children: [textNode(lines.join('\n'))] };
  });
}
