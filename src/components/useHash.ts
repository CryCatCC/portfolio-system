"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let restore: (() => void) | null = null;

function notify() {
  listeners.forEach((listener) => listener());
}

// Next міняє адресу через history.pushState, а на нього браузер подію не шле:
// без цього клік по закладці змінив би хеш, але не сторінку. Next викликає його
// всередині useInsertionEffect, де не можна оновлювати стан, тому сповіщаємо пізніше.
// Обгортка одна на всіх підписників, вона знімається, коли підписників не лишилось.
function attach() {
  const { pushState, replaceState } = window.history;
  const onHistory = () => queueMicrotask(notify);
  window.history.pushState = function (...args) {
    pushState.apply(this, args);
    onHistory();
  };
  window.history.replaceState = function (...args) {
    replaceState.apply(this, args);
    onHistory();
  };
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.history.pushState = pushState;
    window.history.replaceState = replaceState;
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) restore = attach();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      restore?.();
      restore = null;
    }
  };
}

const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

/** Поточний хеш адреси без `#` (порожній, якщо його немає). Оновлюється при гортанні журналу. */
export function useHash() {
  return useSyncExternalStore(subscribe, getHash, getServerHash);
}
