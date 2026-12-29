import React from 'react';
import { BookOpen, Info, Lightbulb } from 'lucide-react';
import type { RichTextBlock } from '../types/cms';
import { ChapterSpotIllustration } from './illustrations/ChapterSpotIllustrations';

/**
 * Safely renders inline **bold** segments as <strong> elements without
 * dangerouslySetInnerHTML.
 */
function renderInlineText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Renders structured rich-text chapter blocks with calm, editorial typography,
 * definition & example callouts, clean responsive tables, and spot art.
 */
export const RichTextRenderer: React.FC<{ blocks: RichTextBlock[] }> = ({
  blocks,
}) => (
  <div className="chapter-prose">
    {blocks.map((block, index) => {
      switch (block.type) {
        case 'heading':
          return block.level === 2 ? (
            <h2 key={index}>{block.text}</h2>
          ) : (
            <h3 key={index}>{block.text}</h3>
          );

        case 'paragraph':
          return <p key={index}>{renderInlineText(block.text)}</p>;

        case 'list': {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag key={index} className="prose-list">
              {block.items.map((item, i) => (
                <li key={i}>{renderInlineText(item)}</li>
              ))}
            </Tag>
          );
        }

        case 'callout': {
          const Icon =
            block.variant === 'definition'
              ? BookOpen
              : block.variant === 'example'
                ? Lightbulb
                : Info;
          const label =
            block.variant === 'definition'
              ? 'DEFINITION'
              : block.variant === 'example'
                ? 'EXAMPLE'
                : 'NOTE';
          return (
            <aside
              key={index}
              className={`callout-box callout-${block.variant}`}
              aria-label={`${label}: ${block.title}`}
            >
              <div className="callout-kicker mono-micro">
                <Icon size={14} aria-hidden="true" />
                <span>{label}</span>
              </div>
              <p className="callout-title">{block.title}</p>
              <p className="callout-body">{renderInlineText(block.body)}</p>
            </aside>
          );
        }

        case 'table':
          return (
            <div key={index} className="table-wrap">
              <table className="editorial-table">
                {block.caption && <caption>{block.caption}</caption>}
                <thead>
                  <tr>
                    {block.headers.map((head, hi) => (
                      <th key={hi} scope="col">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci}>{renderInlineText(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );

        case 'illustration':
          return (
            <ChapterSpotIllustration
              key={index}
              artKey={block.key}
              caption={block.caption}
            />
          );

        default:
          return null;
      }
    })}
  </div>
);
