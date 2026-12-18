"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { filterCountries } from "@/lib/country-search";
import type { CountryOption } from "@/lib/photo-types";

type Props = {
  id: string;
  countries: CountryOption[];
  value: string;
  onChange: (code: string) => void;
};

/** Type-to-search country picker (ARIA 1.2 combobox with a listbox popup). */
export function CountryCombobox({ id, countries, value, onChange }: Props) {
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const selectedName = countries.find((c) => c.code === value)?.name ?? "";
  const results = useMemo(() => filterCountries(countries, query), [countries, query]);
  const activeOption = open ? results[active] : undefined;

  function openList() {
    if (open) return;
    setQuery("");
    setActive(Math.max(0, countries.findIndex((c) => c.code === value)));
    setOpen(true);
    requestAnimationFrame(() => scrollToActive(Math.max(0, countries.findIndex((c) => c.code === value))));
  }

  function close() {
    setOpen(false);
    setQuery("");
  }

  function choose(option: CountryOption) {
    onChange(option.code);
    close();
  }

  function scrollToActive(index: number) {
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }

  function move(index: number) {
    if (!results.length) return;
    const next = (index + results.length) % results.length;
    setActive(next);
    scrollToActive(next);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) openList();
        else move(active + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) openList();
        else move(active - 1);
        break;
      case "Home":
        if (open) { event.preventDefault(); move(0); }
        break;
      case "End":
        if (open) { event.preventDefault(); move(results.length - 1); }
        break;
      case "Enter":
        if (open && activeOption) {
          event.preventDefault();
          choose(activeOption);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Tab":
        close();
        break;
    }
  }

  return (
    <div className="relative mt-3">
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeOption ? `${listId}-${activeOption.code}` : undefined}
        autoComplete="off"
        spellCheck={false}
        placeholder={open ? "Search countries" : undefined}
        value={open ? query : selectedName}
        onFocus={openList}
        onClick={openList}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
          listRef.current?.scrollTo({ top: 0 });
        }}
        onKeyDown={handleKeyDown}
        onBlur={close}
        className="country-select block h-12 w-full rounded-[10px] border border-[var(--line)] bg-white pl-4 pr-11 text-base text-[var(--ink)] placeholder:text-[var(--muted)] transition-[border-color,box-shadow] duration-150 hover:border-[#4C1D95]/40! focus:border-[#4C1D95]! focus:shadow-[0_0_0_4px_rgb(76_29_149_/_0.14)] focus-visible:outline-none!"
      />
      <ChevronDown
        className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 transition-transform ${open ? "rotate-180 text-[#4C1D95]" : "text-[var(--muted)]"}`}
        aria-hidden="true"
      />

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label="Countries"
        hidden={!open}
        className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 overflow-y-auto overscroll-contain rounded-xl bg-white p-1 shadow-[0_12px_32px_-12px_rgb(76_29_149_/_0.28)] ring-1 ring-[#4C1D95]/15 [scrollbar-width:thin]"
      >
        {results.length ? (
          results.map((option, index) => {
            const selected = option.code === value;
            return (
              <li
                key={option.code}
                id={`${listId}-${option.code}`}
                role="option"
                aria-selected={selected}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(option)}
                onMouseMove={() => index !== active && setActive(index)}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm ${
                  index === active ? "bg-[#4C1D95]/[0.07]" : ""
                } ${selected ? "font-semibold text-[#4C1D95]" : "text-[var(--ink)]"}`}
              >
                {option.name}
                {selected ? <Check className="h-4 w-4 text-[#4C1D95]" aria-hidden="true" /> : null}
              </li>
            );
          })
        ) : (
          <li role="presentation" className="px-3 py-2.5 text-sm text-[var(--muted)]">
            No country matches “{query}”
          </li>
        )}
      </ul>
    </div>
  );
}
