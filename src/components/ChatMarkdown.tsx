import type { ReactNode } from 'react';

type ListItem = {
  marker?: string;
  text: string;
};

function renderInlineMarkdown(text: string, keyPrefix: string) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+?\*\*|`[^`]+?`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${match.index}`;

    if (token.startsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-gray-900">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(
        <code key={key} className="rounded bg-gray-100 px-1 py-0.5 text-[0.92em] text-gray-700">
          {token.slice(1, -1)}
        </code>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function MarkdownLines({ text, blockKey }: { text: string; blockKey: string }) {
  const lines = text.split('\n');

  return (
    <>
      {lines.map((line, index) => (
        <span key={`${blockKey}-${index}`}>
          {index > 0 && <br />}
          {renderInlineMarkdown(line, `${blockKey}-${index}`)}
        </span>
      ))}
    </>
  );
}

function ListBlock({
  items,
  ordered,
  blockKey,
}: {
  items: ListItem[];
  ordered: boolean;
  blockKey: string;
}) {
  const ListTag = ordered ? 'ol' : 'ul';

  return (
    <ListTag className={`${ordered ? 'list-decimal' : 'list-disc'} my-2 space-y-1 pl-5`}>
      {items.map((item, index) => (
        <li key={`${blockKey}-${item.marker ?? index}-${index}`} className="pl-0.5">
          <MarkdownLines text={item.text} blockKey={`${blockKey}-item-${index}`} />
        </li>
      ))}
    </ListTag>
  );
}

export default function ChatMarkdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const currentLine = lines[index];

    if (!currentLine.trim()) {
      index += 1;
      continue;
    }

    const headingMatch = currentLine.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (headingMatch) {
      blocks.push(
        <p key={`heading-${index}`} className="mb-2 mt-3 first:mt-0 font-semibold text-gray-900">
          <MarkdownLines text={headingMatch[2]} blockKey={`heading-${index}`} />
        </p>,
      );
      index += 1;
      continue;
    }

    const orderedMatch = currentLine.match(/^(\d+)\.\s+(.+)$/);
    if (orderedMatch) {
      const items: ListItem[] = [];

      while (index < lines.length) {
        const itemMatch = lines[index].match(/^(\d+)\.\s+(.+)$/);
        if (!itemMatch) break;

        items.push({ marker: itemMatch[1], text: itemMatch[2] });
        index += 1;
      }

      blocks.push(<ListBlock key={`ol-${index}`} items={items} ordered blockKey={`ol-${index}`} />);
      continue;
    }

    const unorderedMatch = currentLine.match(/^[-*+]\s+(.+)$/);
    if (unorderedMatch) {
      const items: ListItem[] = [];

      while (index < lines.length) {
        const itemMatch = lines[index].match(/^[-*+]\s+(.+)$/);
        if (!itemMatch) break;

        items.push({ text: itemMatch[1] });
        index += 1;
      }

      blocks.push(<ListBlock key={`ul-${index}`} items={items} ordered={false} blockKey={`ul-${index}`} />);
      continue;
    }

    const paragraphLines = [currentLine];
    index += 1;

    while (index < lines.length && lines[index].trim()) {
      if (/^(#{1,6})\s+/.test(lines[index])) break;
      if (/^(\d+)\.\s+/.test(lines[index])) break;
      if (/^[-*+]\s+/.test(lines[index])) break;
      paragraphLines.push(lines[index]);
      index += 1;
    }

    blocks.push(
      <p key={`p-${index}`} className="my-2 first:mt-0 last:mb-0">
        <MarkdownLines text={paragraphLines.join('\n')} blockKey={`p-${index}`} />
      </p>,
    );
  }

  if (blocks.length === 0) return null;

  return <div className="chat-markdown">{blocks}</div>;
}
