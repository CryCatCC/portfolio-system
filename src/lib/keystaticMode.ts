/** Репозиторій, у який Keystatic зберігає кейси в GitHub-режимі. */
export const GITHUB_REPO = "CryCatCC/portfolio-system";

/**
 * GitHub-режим: на живому сайті (продакшен-збірка) і локально з `NEXT_PUBLIC_KEYSTATIC_GITHUB=1`.
 * Звичайний `npm run dev` працює в локальному режимі.
 * NODE_ENV і NEXT_PUBLIC_* фіксуються під час збірки, тому браузерна частина адмінки бачить те саме значення.
 */
export const isGitHubMode =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";
