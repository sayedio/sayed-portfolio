"use client";

import { useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { getIcon } from "@/lib/icon-registry";

const ChevronIcon: IconType | null = getIcon("HiOutlineChevronDown");
const PlusIcon: IconType | null = getIcon("HiOutlinePlus");
const TrashIcon: IconType | null = getIcon("HiOutlineTrash");
const DragIcon: IconType | null = getIcon("HiOutlineBars3");
const UpIcon: IconType | null = getIcon("HiOutlineChevronUp");
const DownIcon: IconType | null = getIcon("HiOutlineChevronDown");

export interface FieldArrayProps<T> {
  items: T[];
  onChange: (next: T[]) => void;
  getKey: (item: T, index: number) => string;
  defaultOpen?: (item: T, index: number) => boolean;
  addLabel?: string;
  emptyText?: string;
  reorderable?: boolean;
  titleFor: (item: T, index: number) => ReactNode;
  metaFor?: (item: T, index: number) => ReactNode;
  renderBody: (
    item: T,
    update: (next: T) => void,
    index: number,
  ) => ReactNode;
  addItem: () => T;
  /**
   * Optional custom add control. When provided, the default
   * `+ {addLabel}` button is hidden and this node is rendered in its
   * place — useful for type-picker dropdowns, etc.
   */
  addMenu?: ReactNode;
}

export function FieldArray<T>({
  items,
  onChange,
  getKey,
  defaultOpen,
  addLabel = "Add item",
  emptyText = "No items yet — add one to get started.",
  reorderable = true,
  titleFor,
  metaFor,
  renderBody,
  addItem,
  addMenu,
}: FieldArrayProps<T>) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [dragging, setDragging] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const isOpen = (i: number) => {
    if (open.has(i)) return true;
    if (defaultOpen) return defaultOpen(items[i], i);
    return false;
  };

  const updateAt = (i: number, next: T) => {
    const copy = items.slice();
    copy[i] = next;
    onChange(copy);
  };

  const removeAt = (i: number) => {
    const copy = items.slice();
    copy.splice(i, 1);
    onChange(copy);
    setOpen((prev) => {
      const n = new Set<number>();
      prev.forEach((v) => {
        if (v < i) n.add(v);
        else if (v > i) n.add(v - 1);
      });
      return n;
    });
  };

  const move = (from: number, to: number) => {
    if (from === to || to < 0 || to >= items.length) return;
    const copy = items.slice();
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    onChange(copy);
    setOpen((prev) => {
      const n = new Set<number>();
      prev.forEach((v) => {
        if (v === from) n.add(to);
        else if (v === to) n.add(from);
        else n.add(v);
      });
      return n;
    });
  };

  const handleAdd = () => {
    const next = addItem();
    onChange([...items, next]);
    setOpen((prev) => {
      const n = new Set(prev);
      n.add(items.length);
      return n;
    });
  };


  return (
    <div>
      {items.length === 0 ? (
        <div className="dash-item-empty">{emptyText}</div>
      ) : null}
      {items.map((item, i) => {
        const opened = isOpen(i);
        return (
          <div
            key={getKey(item, i)}
            className={`dash-item${opened ? " is-open" : ""}${dragging === i ? " is-dragging" : ""}`}
            draggable={reorderable}
            onDragStart={() => setDragging(i)}
            onDragOver={(e) => {
              if (dragging == null) return;
              e.preventDefault();
            }}
            onDrop={() => {
              if (dragging != null) move(dragging, i);
              setDragging(null);
            }}
            onDragEnd={() => setDragging(null)}
          >
            <button
              type="button"
              className="dash-item-head"
              onClick={() => toggle(i)}
              aria-expanded={opened}
            >
              {reorderable ? (
                <span className="dash-item-handle" aria-hidden>
                  {DragIcon ? <DragIcon /> : null}
                </span>
              ) : null}
              <span className="dash-item-title">{titleFor(item, i)}</span>
              {metaFor ? (
                <span className="dash-item-meta">{metaFor(item, i)}</span>
              ) : null}
              {ChevronIcon ? (
                <span
                  style={{
                    transform: opened ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.18s ease",
                    color: "var(--color-on-surface-variant)",
                    display: "inline-flex",
                  }}
                >
                  <ChevronIcon />
                </span>
              ) : null}
            </button>
            {opened ? (
              <div className="dash-item-body">
                {renderBody(item, (next) => updateAt(i, next), i)}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 8,
                    paddingTop: 12,
                    borderTop: "1px dashed var(--color-outline-variant)",
                  }}
                >
                  <div style={{ display: "flex", gap: 6 }}>
                    {reorderable ? (
                      <>
                        <button
                          type="button"
                          className="dash-btn dash-btn--sm"
                          onClick={() => move(i, i - 1)}
                          disabled={i === 0}
                          title="Move up"
                          aria-label="Move up"
                        >
                          {UpIcon ? <UpIcon /> : "↑"}
                        </button>
                        <button
                          type="button"
                          className="dash-btn dash-btn--sm"
                          onClick={() => move(i, i + 1)}
                          disabled={i === items.length - 1}
                          title="Move down"
                          aria-label="Move down"
                        >
                          {DownIcon ? <DownIcon /> : "↓"}
                        </button>
                      </>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="dash-btn dash-btn--sm dash-btn--danger"
                    onClick={() => removeAt(i)}
                    title="Remove"
                  >
                    {TrashIcon ? <TrashIcon /> : null} Remove
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {addMenu ? (
          addMenu
        ) : (
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={handleAdd}
          >
            {PlusIcon ? <PlusIcon /> : null} {addLabel}
          </button>
        )}
      </div>
    </div>
  );
}
