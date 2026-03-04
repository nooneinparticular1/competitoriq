"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { BUSINESS_TYPES, type BusinessCategory, type BusinessTypeDefinition } from "@/lib/data/business-types";

type BusinessTypeSelectorProps = {
  locale: "de" | "en";
  selectedTypeCode?: string;
  onSelect: (type: BusinessTypeDefinition, category: BusinessCategory) => void;
};

export function BusinessTypeSelector({
  locale,
  selectedTypeCode,
  onSelect,
}: BusinessTypeSelectorProps) {
  const [query, setQuery] = useState("");
  const [activeCategoryCode, setActiveCategoryCode] = useState(
    BUSINESS_TYPES.categories[0]?.code ?? "",
  );

  const activeCategory =
    BUSINESS_TYPES.categories.find((category) => category.code === activeCategoryCode) ??
    BUSINESS_TYPES.categories[0];

  const filteredTypes = useMemo(() => {
    if (!activeCategory) {
      return [];
    }

    const lowered = query.trim().toLowerCase();
    if (!lowered) {
      return activeCategory.types;
    }

    return activeCategory.types.filter((type) => {
      const label = locale === "de" ? type.label_de : type.label_en;
      return (
        label.toLowerCase().includes(lowered) ||
        type.code.toLowerCase().includes(lowered) ||
        type.keywords.some((keyword) => keyword.toLowerCase().includes(lowered))
      );
    });
  }, [activeCategory, locale, query]);

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <section className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          {locale === "de" ? "Kategorien" : "Categories"}
        </h3>
        <div className="grid gap-2">
          {BUSINESS_TYPES.categories.map((category) => {
            const label = locale === "de" ? category.label_de : category.label_en;
            const active = category.code === activeCategory?.code;

            return (
              <button
                className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background hover:bg-muted"
                }`}
                key={category.code}
                onClick={() => setActiveCategoryCode(category.code)}
                type="button"
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <Input
          onChange={(event) => setQuery(event.target.value)}
          placeholder={locale === "de" ? "Typen durchsuchen..." : "Search business types..."}
          value={query}
        />

        <div className="mt-4 grid gap-2">
          {filteredTypes.map((type) => {
            const label = locale === "de" ? type.label_de : type.label_en;
            const selected = selectedTypeCode === type.code;

            return (
              <button
                className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                  selected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background hover:bg-muted"
                }`}
                key={type.code}
                onClick={() => {
                  if (activeCategory) {
                    onSelect(type, activeCategory);
                  }
                }}
                type="button"
              >
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{type.code}</p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
