import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Plus, Search, X } from 'lucide-react';
import { ALL_INTEREST_TAGS } from '../../data/catalogExtensions';
import { searchInterestTags } from '../../lib/progression';
import type { InterestTagId } from '../../types';

interface InterestPebblePickerProps {
  selectedInterests: InterestTagId[];
  onAddInterest: (tagId: InterestTagId) => void;
  onRemoveInterest: (tagId: InterestTagId) => void;
  onClearAll: () => void;
}

export function InterestPebblePicker({
  selectedInterests,
  onAddInterest,
  onRemoveInterest,
  onClearAll,
}: InterestPebblePickerProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedTagObjects = useMemo(
    () =>
      selectedInterests
        .map((id) => ALL_INTEREST_TAGS.find((t) => t.id === id))
        .filter((t): t is (typeof ALL_INTEREST_TAGS)[number] => Boolean(t)),
    [selectedInterests]
  );

  const availableMatches = useMemo(
    () => searchInterestTags(ALL_INTEREST_TAGS, query, selectedInterests),
    [query, selectedInterests]
  );

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSelect = (tagId: InterestTagId) => {
    onAddInterest(tagId);
    setQuery('');
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-wrap"
      data-testid="interest-pebble-picker"
    >
      {/* Search + Dropdown Combobox */}
      <div className="relative w-full sm:w-72 shrink-0">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && availableMatches.length > 0) {
                e.preventDefault();
                handleSelect(availableMatches[0].id);
              } else if (e.key === 'Escape') {
                setOpen(false);
              }
            }}
            placeholder="Filter by interest or subject..."
            aria-label="Search or add interests"
            aria-expanded={open}
            aria-controls="interest-dropdown-list"
            role="combobox"
            data-testid="interest-search-input"
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-teal-600 dark:focus:border-teal-400 transition-colors"
          />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle interests dropdown list"
            className="absolute right-2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {open && (
          <div
            id="interest-dropdown-list"
            role="listbox"
            aria-label="Available interests"
            data-testid="interest-dropdown-list"
            className="absolute left-0 right-0 sm:w-84 top-full mt-1.5 z-40 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl max-h-64 overflow-y-auto py-1"
          >
            {availableMatches.length === 0 ? (
              <div className="px-3 py-3 text-xs text-[var(--ink-muted)] text-center">
                {query.trim()
                  ? `No more subjects matching "${query.trim()}"`
                  : 'All subjects added to your feed'}
              </div>
            ) : (
              availableMatches.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  role="option"
                  aria-selected={false}
                  onClick={() => handleSelect(tag.id)}
                  className="w-full px-3 py-2 text-left flex items-center justify-between gap-2 hover:bg-[var(--bg-surface-2)] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                      <span className="truncate">{tag.label}</span>
                      <span className="text-[10px] font-normal text-[var(--ink-muted)] shrink-0">
                        · {tag.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--ink-muted)] truncate">
                      {tag.tagline}
                    </p>
                  </div>
                  <Plus className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Removable Pebble Chips */}
      <div
        className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0"
        data-testid="selected-interest-pebbles"
      >
        {selectedTagObjects.length === 0 ? (
          <span className="text-xs text-[var(--ink-muted)]">
            Showing entire national curriculum — add topics to personalize
          </span>
        ) : (
          <>
            {selectedTagObjects.map((tag) => (
              <span
                key={tag.id}
                data-testid={`interest-pebble-${tag.id}`}
                className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full bg-[var(--bg-surface-2)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap"
              >
                <span>{tag.label}</span>
                <button
                  type="button"
                  onClick={() => onRemoveInterest(tag.id)}
                  aria-label={`Remove ${tag.label}`}
                  className="p-0.5 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={onClearAll}
              className="text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] px-1.5 py-1 cursor-pointer whitespace-nowrap underline-offset-2 hover:underline"
            >
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}
