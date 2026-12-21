"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { prepare, search, type SearchEntry } from "./match";

type IndexState = { status: "idle" | "loading" | "failed" } | { status: "ready"; index: ReturnType<typeof prepare> };

/**
 * Header search: a button (and Ctrl/Cmd+K) that opens a modal dialog with instant results.
 * The native <dialog> traps focus, closes on Escape and returns focus to where it was before opening.
 * The input follows the ARIA combobox pattern: arrows move through results, Enter opens one.
 */
export default function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [data, setData] = useState<IndexState>({ status: "idle" });
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listId = useId();

  const results = useMemo(() => (data.status === "ready" ? search(data.index, query) : []), [data, query]);

  const open = () => {
    dialog.current?.showModal();
    input.current?.select();
    if (data.status === "idle" || data.status === "failed") {
      setData({ status: "loading" });
      fetch("/search-index.json")
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
        .then((entries: SearchEntry[]) => {
          if (!Array.isArray(entries)) throw new Error("search index is not a list");
          setData({ status: "ready", index: prepare(entries) });
        })
        .catch((err) => {
          console.error("Search index failed to load:", err);
          setData({ status: "failed" }); // reopening the dialog tries again
        });
    }
  };
  const close = () => dialog.current?.close();
  const go = (url: string) => {
    close();
    router.push(url);
  };

  // Ctrl+K / Cmd+K from anywhere on the page
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[Math.min(active, results.length - 1)].url);
    }
  };

  const optionId = (i: number) => `${listId}-opt-${i}`;
  const hasQuery = query.trim().length > 0;
  let status = "";
  if (data.status === "loading") status = "Loading search…";
  else if (data.status === "failed") status = "Search is unavailable right now. Close and try again, or";
  else if (hasQuery)
    status = results.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : "No results";

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        className="inline-flex min-h-11 min-w-11 flex-none items-center justify-center gap-2 rounded-full text-ink transition-colors duration-150 hover:bg-blue-tint xl:px-3"
      >
        <Search aria-hidden className="h-5 w-5" />
        <span className="sr-only xl:not-sr-only xl:text-[0.95rem] xl:font-medium">Search</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={`${listId}-title`}
        onClose={() => setActive(0)}
        // Close when the backdrop (the dialog element itself) is clicked
        onClick={(e) => e.target === dialog.current && close()}
        className="mx-auto mt-[10vh] w-[min(40rem,calc(100%-2rem))] max-h-[80vh] rounded-[var(--radius-card)] p-0 text-ink shadow-[var(--shadow-card-hover)] backdrop:bg-ink/50"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <h2 id={`${listId}-title`} className="sr-only">
            Search the site
          </h2>
          <Search aria-hidden className="h-5 w-5 flex-none text-muted" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-label="Search the site"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length ? optionId(Math.min(active, results.length - 1)) : undefined}
            autoComplete="off"
            enterKeyHint="go"
            placeholder="Search services, success stories, industries"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            className="min-h-14 w-full bg-transparent text-base outline-none placeholder:text-muted/80"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full hover:bg-blue-tint"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <ul id={listId} role="listbox" aria-label="Search results" className="max-h-[60vh] overflow-y-auto p-2">
          {results.map((r, i) => (
            <li
              key={r.url}
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => go(r.url)}
              className={`cursor-pointer rounded-xl px-4 py-3 ${i === active ? "bg-blue-tint" : ""}`}
            >
              <span className="eyebrow block !text-xs">{r.section}</span>
              <span className="block font-semibold text-ink">{r.title}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{r.summary}</span>
            </li>
          ))}
        </ul>

        <p role="status" className={`px-6 pb-5 text-sm text-muted ${status && !results.length ? "" : "sr-only"}`}>
          {status}
          {data.status === "failed" && (
            <>
              {" "}
              <Link href="/contact/" onClick={close} className="font-semibold text-action underline">
                contact us
              </Link>
              .
            </>
          )}
          {hasQuery && data.status === "ready" && !results.length && (
            <>
              {" "}
              for “{query.trim()}”. Try another word, or{" "}
              <Link href="/contact/" onClick={close} className="font-semibold text-action underline">
                ask us directly
              </Link>
              .
            </>
          )}
        </p>
      </dialog>
    </>
  );
}
