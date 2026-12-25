"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";

/** Права частина шапки: перемикач мови й головна кнопка. Мова поки лише запамʼятовується, переклад тексту додамо окремо. */
export function HeaderControls() {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <div className="flex items-center gap-6">
      <LanguageSwitch value={language} onChange={setLanguage} />
      <Button href="/#contact" arrow>
        Let&apos;s talk
      </Button>
    </div>
  );
}
