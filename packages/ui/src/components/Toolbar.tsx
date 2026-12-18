"use client";
import { Search, ChevronLeft } from "lucide-react";
import Link from "next/link";
export function Toolbar({
  title,
  options,
  value,
  select,
  query,
  search,
}: {
  title: string;
  options: string[];
  value: string;
  select: (v: string) => void;
  query: string;
  search: (q: string) => void;
}) {
  return (
    <>
      <h1>
        <Link href="/pos" aria-label="Back to menu">
          <ChevronLeft />
        </Link>
        {title}
      </h1>
      <div className="toolbar">
        {options.map((v) => (
          <button key={v} aria-pressed={value === v} onClick={() => select(v)}>
            {v}
          </button>
        ))}
        <label className="search">
          <Search size={19} />
          <input
            aria-label="Search"
            placeholder="Search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
    </>
  );
}
