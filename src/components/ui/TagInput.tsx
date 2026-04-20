"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";

export default function TagInput({
  value,
  onChange,
  placeholder,
  suggestions = [],
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder: string;
  suggestions?: string[];
}) {
  const [draft, setDraft] = useState("");

  const addTag = (tag: string) => {
    const clean = tag.trim();
    if (!clean || value.includes(clean)) return;
    onChange([...value, clean]);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <Input
        value={draft}
        placeholder={placeholder}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag(draft);
          }
        }}
      />
      <div className="flex flex-wrap gap-2">
        {value.map((tag) => (
          <button
            type="button"
            key={tag}
            onClick={() => onChange(value.filter((t) => t !== tag))}
          >
            <Badge>{tag} ×</Badge>
          </button>
        ))}
      </div>
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              type="button"
              key={item}
              className="rounded-full border border-violet-200 px-2 py-1 text-xs text-violet-700"
              onClick={() => addTag(item)}
            >
              + {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
