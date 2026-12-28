import Markdoc, { type RenderableTreeNodes } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Heading({ level, children }: { level: number; children?: ReactNode }) {
  // Більший відступ зверху відділяє розділ від попереднього, менший знизу тримає заголовок біля його тексту.
  if (level <= 2) return <h2 className="-mb-2 pt-8 text-lead text-ink">{children}</h2>;
  return <h3 className="text-body text-ink">{children}</h3>;
}

function Paragraph({ children }: { children?: ReactNode }) {
  // Markdoc кладе картинку в абзац. Абзац лише з картинок тягнеться на всю ширину сторінки,
  // а не на ширину рядка тексту, щоб широкі картинки лишалися читабельними.
  const onlyImages = React.Children.toArray(children).every(
    (child) => React.isValidElement(child) && child.type === CaseImage,
  );
  if (onlyImages) return <div className="flex flex-col gap-6">{children}</div>;
  return <p className="max-w-prose text-body text-ink-muted">{children}</p>;
}

function List({ ordered, children }: { ordered?: boolean; children?: ReactNode }) {
  const Tag = ordered ? "ol" : "ul";
  const marker = ordered ? "list-decimal" : "list-disc";
  return <Tag className={`flex max-w-prose flex-col gap-2 pl-6 text-body text-ink-muted ${marker}`}>{children}</Tag>;
}

function TextLink({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a href={href} className={`text-accent underline ${focusRing}`}>
      {children}
    </a>
  );
}

// width і height прийшли з самого файлу (src/lib/imageSize.ts), тому картинка будь-яких пропорцій
// займає своє місце до завантаження й не зсуває текст. Ширину дає клас, висота рахується з пропорції.
function CaseImage({ src, alt, width, height }: { src: string; alt?: string; width: number; height: number }) {
  return (
    <Image
      src={src}
      alt={alt ?? ""}
      width={width}
      height={height}
      sizes="(min-width: 64rem) 1050px, 100vw"
      // Не ширша за сам файл, щоб вузька картинка не розтягувалась і не розмивалась.
      style={{ maxWidth: width }}
      className="h-auto w-full border border-line"
    />
  );
}

const components = { Heading, Paragraph, List, TextLink, CaseImage };

/** Текст кейса з Keystatic: заголовки, абзаци, списки й картинки в тому порядку, як їх розставлено в адмінці. */
export function CaseBody({ tree }: { tree: RenderableTreeNodes }) {
  return <div className="flex flex-col gap-6">{Markdoc.renderers.react(tree, React, { components })}</div>;
}
