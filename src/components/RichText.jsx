import { Fragment } from 'react';

// Renders the small amount of inline formatting used by article copy:
// [label](/internal-path/) links and **bold** phrases.
export default function RichText({ text = '' }) {
  const tokens = String(text).split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {tokens.map((token, index) => {
        const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const external = /^https?:\/\//.test(href);
          return (
            <a
              key={index}
              href={href}
              {...(external ? { rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          );
        }
        const bold = token.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={index}>{bold[1]}</strong>;
        return <Fragment key={index}>{token}</Fragment>;
      })}
    </>
  );
}
