"use client";

import { useState } from "react";
import {
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi";
import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { ImageField } from "@/components/dashboard/forms/ImageField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import type { BlogBlock, BlogBlockType } from "@/types";

interface BlockListProps {
  blocks: BlogBlock[];
  onChange: (blocks: BlogBlock[]) => void;
}

/**
 * Editor for a `BlogBlock[]` body. The list itself is a sortable accordion
 * (powered by `FieldArray`); each block's body renders an appropriate
 * sub-form via `BlockBody`.
 */
export function BlockList({ blocks, onChange }: BlockListProps) {
  return (
    <FieldArray<BlogBlock>
      items={blocks}
      onChange={onChange}
      addLabel="Add block"
      getKey={(block, i) => `${block.type}-${i}`}
      defaultOpen={() => true}
      titleFor={(block, i) => `${block.type} · #${i + 1}`}
      metaFor={() => ""}
      addItem={() => makeBlock("paragraph")}
      renderBody={(block, updateBlock) => (
        <BlockBody block={block} onChange={updateBlock} />
      )}
      addMenu={
        <AddBlockMenu
          onPick={(type) => onChange([...blocks, makeBlock(type)])}
        />
      }
    />
  );
}

/* ---------------- Sub-components ---------------- */

const BLOCK_TYPES: { value: BlogBlockType; label: string }[] = [
  { value: "paragraph", label: "Paragraph" },
  { value: "heading", label: "Heading" },
  { value: "image", label: "Image" },
  { value: "code", label: "Code" },
  { value: "quote", label: "Quote" },
  { value: "list", label: "List" },
  { value: "callout", label: "Callout" },
  { value: "divider", label: "Divider" },
];

function AddBlockMenu({ onPick }: { onPick: (t: BlogBlockType) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="dash-block-add">
      <button
        type="button"
        className="dash-btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <HiOutlinePlus className="text-base" /> Add block
        {open ? (
          <HiOutlineChevronUp className="text-xs" />
        ) : (
          <HiOutlineChevronDown className="text-xs" />
        )}
      </button>
      {open ? (
        <div className="dash-block-add-menu" role="menu">
          {BLOCK_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              role="menuitem"
              onClick={() => {
                onPick(t.value);
                setOpen(false);
              }}
              className="dash-block-add-item"
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function BlockBody({
  block,
  onChange,
}: {
  block: BlogBlock;
  onChange: (next: BlogBlock) => void;
}) {
  return (
    <div className="dash-form-grid">
      <SelectField
        label="Block type"
        value={block.type}
        onChange={(v) => onChange(makeBlock(v as BlogBlockType, block))}
        options={BLOCK_TYPES}
      />
      {renderBlockFields(block, onChange)}
      <div className="dash-field dash-field--full">
        <button
          type="button"
          className="dash-btn dash-btn--danger"
          onClick={() => {
            // The parent (FieldArray) wires the actual delete; here we just
            // re-emit a sentinel that the consumer can interpret. Simpler:
            // expose a dedicated onDelete via a custom UI below.
            onChange(block);
          }}
          disabled
          aria-hidden
          style={{ display: "none" }}
        >
          <HiOutlineTrash /> Delete
        </button>
      </div>
    </div>
  );
}

function renderBlockFields(
  block: BlogBlock,
  onChange: (next: BlogBlock) => void,
) {
  switch (block.type) {
    case "paragraph":
      return (
        <div className="dash-field dash-field--full">
          <TextareaField
            label="Text"
            value={block.text}
            onChange={(v) => onChange({ ...block, text: v })}
            rows={4}
            mono
          />
        </div>
      );

    case "heading":
      return (
        <>
          <SelectField
            label="Level"
            value={String(block.level)}
            onChange={(v) =>
              onChange({
                ...block,
                level: v === "3" ? 3 : 2,
              })
            }
            options={[
              { value: "2", label: "H2" },
              { value: "3", label: "H3" },
            ]}
          />
          <div className="dash-field dash-field--full">
            <TextField
              label="Heading text"
              value={block.text}
              onChange={(v) => onChange({ ...block, text: v })}
            />
          </div>
        </>
      );

    case "image":
      return (
        <>
          <div className="dash-field dash-field--full">
            <ImageField
              label="Image URL"
              value={block.src}
              onChange={(v) => onChange({ ...block, src: v })}
            />
          </div>
          <TextField
            label="Alt text"
            value={block.alt}
            onChange={(v) => onChange({ ...block, alt: v })}
          />
          <div className="dash-field dash-field--full">
            <TextField
              label="Caption (optional)"
              value={block.caption ?? ""}
              onChange={(v) => onChange({ ...block, caption: v })}
            />
          </div>
        </>
      );

    case "code":
      return (
        <>
          <TextField
            label="Language"
            value={block.language}
            onChange={(v) => onChange({ ...block, language: v })}
            placeholder="tsx, ts, js, json, css, html, bash…"
            mono
          />
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Code"
              value={block.code}
              onChange={(v) => onChange({ ...block, code: v })}
              rows={8}
              mono
            />
          </div>
        </>
      );

    case "quote":
      return (
        <>
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Quote"
              value={block.text}
              onChange={(v) => onChange({ ...block, text: v })}
              rows={3}
            />
          </div>
          <div className="dash-field dash-field--full">
            <TextField
              label="Citation (optional)"
              value={block.cite ?? ""}
              onChange={(v) => onChange({ ...block, cite: v })}
            />
          </div>
        </>
      );

    case "list":
      return (
        <>
          <ToggleField
            label="Ordered (numbered)"
            value={block.ordered}
            onChange={(v) => onChange({ ...block, ordered: v })}
          />
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Items (one per line)"
              value={block.items.join("\n")}
              onChange={(v) =>
                onChange({
                  ...block,
                  items: v
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              rows={5}
            />
          </div>
        </>
      );

    case "callout":
      return (
        <>
          <SelectField
            label="Variant"
            value={block.variant}
            onChange={(v) =>
              onChange({
                ...block,
                variant: v as "info" | "warning" | "success",
              })
            }
            options={[
              { value: "info", label: "Info" },
              { value: "warning", label: "Warning" },
              { value: "success", label: "Success" },
            ]}
          />
          <div className="dash-field dash-field--full">
            <TextField
              label="Title (optional)"
              value={block.title ?? ""}
              onChange={(v) => onChange({ ...block, title: v })}
            />
          </div>
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Text"
              value={block.text}
              onChange={(v) => onChange({ ...block, text: v })}
              rows={3}
            />
          </div>
        </>
      );

    case "divider":
      return (
        <p className="dash-field dash-field--full" style={{ color: "#888" }}>
          A horizontal rule — no content to edit.
        </p>
      );
  }
}

/* ---------------- Helpers ---------------- */

function makeBlock(type: BlogBlockType, prev?: BlogBlock): BlogBlock {
  switch (type) {
    case "paragraph":
      return { type, text: "" };
    case "heading":
      return { type, level: 2, text: "" };
    case "image":
      return { type, src: "", alt: "" };
    case "code":
      return { type, language: "tsx", code: "" };
    case "quote":
      return { type, text: "" };
    case "list":
      return { type, ordered: false, items: [] };
    case "callout":
      return { type, variant: "info", text: "" };
    case "divider":
      return { type };
  }
  // If the type doesn't match any known block, return the previous block
  // untouched (or an empty paragraph as a safety net).
  return prev ?? { type: "paragraph", text: "" };
}
