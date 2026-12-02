import type { ComponentPropsWithoutRef } from "react";

export type SocialButtonProps = Omit<ComponentPropsWithoutRef<"a">, "children" | "aria-label"> & {
  /** Яка іконка: пошта, LinkedIn або Behance. */
  icon: "mail" | "linkedin" | "behance";
  /** Опис для скрінрідера, наприклад «Написати на пошту». Обов'язковий: у кнопки немає видимого тексту. */
  label: string;
  /** Куди веде кнопка: `mailto:`, адреса профілю або якір на секцію. */
  href: string;
};

const icons = {
  mail: (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="14" height="10" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </svg>
  ),
  linkedin: (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
      <circle cx="5.5" cy="5.8" r="1.4" />
      <rect x="4.4" y="8" width="2.2" height="7" />
      <path d="M8.4 8h2.1v1c.5-.8 1.3-1.2 2.3-1.2 1.9 0 2.8 1.2 2.8 3.2v4h-2.2v-3.6c0-.9-.4-1.4-1.2-1.4-.9 0-1.6.6-1.6 1.6V15H8.4z" />
    </svg>
  ),
  behance: (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 5h4.5a2.2 2.2 0 0 1 0 4.4H2zM2 9.4h5a2.3 2.3 0 0 1 0 4.6H2z" />
      <path d="M11.5 6h5M11.5 11.2h5a2.4 2.4 0 1 0-.6 2.3" />
    </svg>
  ),
} as const;

/** Кругла кнопка-посилання із соцмережею або поштою. Використовуй для контактів збоку чи в підвалі. */
export function SocialButton({ icon, label, href, className = "", ...rest }: SocialButtonProps) {
  return (
    <a
      {...rest}
      href={href}
      aria-label={label}
      className={`inline-flex size-10 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
    >
      {icons[icon]}
    </a>
  );
}
