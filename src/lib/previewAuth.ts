import { cookies } from "next/headers";
import { GITHUB_REPO, isGitHubMode } from "./keystaticMode";

/**
 * Чи може відвідувач вмикати превʼю чернеток. Чернетки не мають бачити сторонні, тому:
 * - GitHub-режим (живий сайт): потрібен вхід у Keystatic через GitHub (cookie `keystatic-gh-access-token`),
 *   і цей обліковий запис має право записувати в репозиторій. Це перевіряє сам GitHub.
 * - локальний режим: дозволено лише в `npm run dev` на цьому комп'ютері.
 */
export async function canPreview(): Promise<boolean> {
  if (!isGitHubMode) return process.env.NODE_ENV === "development";

  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return false;

  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-preview",
      },
      cache: "no-store",
    });
    if (!response.ok) return false;
    const repo = (await response.json()) as { permissions?: { push?: boolean } };
    return repo.permissions?.push === true;
  } catch {
    return false;
  }
}
