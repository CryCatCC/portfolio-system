import Markdoc, { type RenderableTreeNodes } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { SplitWords } from "@/components/sections/SplitWords";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Заголовок із самого тексту виходить по словах, інакше (посилання, виділення) цілим рядком.
function headingContent(children?: ReactNode) {
  const parts = React.Children.toArray(children);
  if (parts.length > 0 && parts.every((part) => typeof part === "string")) {
    return { reveal: "title", content: <SplitWords text={parts.join("")} reveal /> };
  }
  return { reveal: "item", content: children };
}

function Heading({ level, children }: { level: number; children?: ReactNode }) {
  const { reveal, content } = headingContent(children);
  // Більший відступ зверху відділяє розділ від попереднього, менший знизу тримає заголовок біля його тексту.
  if (level <= 2) {
    return (
      <h2 data-reveal={reveal} className="-mb-2 pt-8 text-lead text-ink">
        {content}
      </h2>
    );
  }
  return (
    <h3 data-reveal={reveal} className="text-body text-ink">
      {content}
    </h3>
  );
}

function Paragraph({ children }: { children?: ReactNode }) {
  // Markdoc кладе картинку в абзац. Абзац лише з картинок тягнеться на всю ширину сторінки,
  // а не на ширину рядка тексту, щоб широкі картинки лишалися читабельними.
  const onlyImages = React.Children.toArray(children).every(
    (child) => React.isValidElement(child) && child.type === CaseImage,
  );
  if (onlyImages) return <div className="flex flex-col gap-6">{children}</div>;
  return (
    <p data-reveal="item" className="max-w-prose text-body text-ink-muted">
      {children}
    </p>
  );
}

function List({ ordered, children }: { ordered?: boolean; children?: ReactNode }) {
  const Tag = ordered ? "ol" : "ul";
  const marker = ordered ? "list-decimal" : "list-disc";
  return (
    <Tag data-reveal="list" className={`flex max-w-prose flex-col gap-2 pl-6 text-body text-ink-muted ${marker}`}>
      {children}
    </Tag>
  );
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
  // Рамка на обгортці: картинка всередині трохи рухається за скролом і не мусить виходити за рамку.
  return (
    // Не ширша за сам файл, щоб вузька картинка не розтягувалась і не розмивалась.
    <span data-reveal="media" style={{ maxWidth: width }} className="block overflow-hidden border border-line">
      <Image
        src={src}
        alt={alt ?? ""}
        width={width}
        height={height}
        sizes="(min-width: 64rem) 1050px, 100vw"
        data-parallax=""
        className="h-auto w-full"
      />
    </span>
  );
}

const components = { Heading, Paragraph, List, TextLink, CaseImage };

/** Текст кейса з Keystatic: заголовки, абзаци, списки й картинки в тому порядку, як їх розставлено в адмінці. */
export function CaseBody({ tree }: { tree: RenderableTreeNodes }) {
  return <div className="flex flex-col gap-6">{Markdoc.renderers.react(tree, React, { components })}</div>;
}
