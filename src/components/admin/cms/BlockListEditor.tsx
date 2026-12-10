"use client";

import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import {
  BLOCK_TYPE_OPTIONS,
  createDefaultBlock,
  type BlockTypeKey,
  type CmsBlock,
} from "@/lib/cms/blocks";
import { stripHtmlToText } from "@/lib/seo-generate";
import { Icon, ICON, IconButton } from "./block-icons";
import { BlockFields } from "./BlockFields";
import { confirmAction } from "@/components/admin/ConfirmDialog";

function blockSummary(block: CmsBlock): string {
  switch (block.type) {
    case "hero":
      return block.heading || "Untitled hero";
    case "contentSection":
      return block.heading || stripHtmlToText(block.bodyHtml).slice(0, 70) || "Untitled section";
    case "cta":
      return block.heading || "Untitled CTA";
    case "summary":
      return `${block.items.length} takeaway${block.items.length === 1 ? "" : "s"}`;
    case "faq":
      return `${block.items.length} question${block.items.length === 1 ? "" : "s"}`;
    case "featureGrid":
      return `${block.items.length} feature${block.items.length === 1 ? "" : "s"}`;
    case "entityGrid":
      return `${block.kind.toLowerCase()} catalogue`;
    case "stats":
      return `${block.items.length} metric${block.items.length === 1 ? "" : "s"}`;
    case "process":
      return `${block.steps.length} steps`;
    default:
      return "";
  }
}

function newBlockId(): string {
  return `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/** Small stroke icons for the block picker / block headers (24px grid, currentColor). */
const BLOCK_ICONS: Record<BlockTypeKey, string> = {
  hero: "M3.5 5.5h17v8h-17zM7 17.5h10M9 20.5h6",
  summary: "M8 6.5h12.5M8 12h12.5M8 17.5h12.5M4 6.5h.01M4 12h.01M4 17.5h.01",
  contentSection: "M4 5.5h16M4 9.5h16M4 13.5h10M4 17.5h13",
  featureGrid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  entityGrid: "M4 5h16v4H4zM4 11h7v8H4zM13 11h7v8h-7z",
  stats: "M5 20V10M12 20V4M19 20v-7",
  process: "M5 6.5h.01M5 12h.01M5 17.5h.01M9 6.5h11M9 12h11M9 17.5h11",
  faq: "M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.2-1.5 2.1v.7M12 18h.01M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19Z",
  cta: "M4 8h16v8H4zM14 12h3M15.5 10.5 17 12l-1.5 1.5",
};

/** "+" affordance between blocks; expands into a picker of block types. */
function BlockInserter({
  open,
  onOpen,
  onClose,
  onPick,
  prominent,
  options,
}: {
  options: typeof BLOCK_TYPE_OPTIONS;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onPick: (type: BlockTypeKey) => void;
  /** Always-visible "Add block" button (end of list / empty page) instead of a hover line. */
  prominent?: boolean;
}) {
  if (open) {
    return (
      <div className="rounded-lg border border-border bg-background p-3 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="mono-label text-muted-foreground">Add a block</p>
          <button type="button" onClick={onClose} className="mono-label text-muted-foreground hover:text-foreground">
            Cancel
          </button>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <li key={o.type}>
              <button
                type="button"
                onClick={() => onPick(o.type)}
                className="flex h-full w-full items-start gap-3 rounded-md border border-border/70 p-3 text-left transition-colors hover:border-foreground/40 hover:bg-muted/40"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                  <Icon d={BLOCK_ICONS[o.type]} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">{o.label}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{o.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (prominent) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
      >
        <Icon d={ICON.plus} />
        Add block
      </button>
    );
  }
  return (
    <div className="group relative flex h-5 items-center justify-center">
      <span className="absolute inset-x-0 top-1/2 h-px bg-transparent transition-colors group-hover:bg-border" aria-hidden />
      <button
        type="button"
        onClick={onOpen}
        title="Insert block here"
        aria-label="Insert block here"
        className="relative inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-background text-muted-foreground opacity-0 transition-opacity hover:text-foreground focus:opacity-100 group-hover:opacity-100"
      >
        <Icon d={ICON.plus} className="h-3 w-3" />
      </button>
    </div>
  );
}

/**
 * Ordered list of content blocks with insert / reorder / duplicate / remove and per-block field
 * editors. Shared by the CMS page editor and the blog post editor; `allowedTypes` narrows the
 * block picker (e.g. blog posts have their own H1, so they don't offer a hero).
 */
export function BlockListEditor({
  blocks,
  setBlocks,
  allowedTypes,
  pageTitle,
  pageContext,
  focusKeyword,
  secondaryKeywords = "",
  startOpen = false,
}: {
  blocks: CmsBlock[];
  setBlocks: Dispatch<SetStateAction<CmsBlock[]>>;
  allowedTypes?: readonly BlockTypeKey[];
  pageTitle: string;
  /** Short description of the page (excerpt / meta description) — grounds the AI prompts. */
  pageContext: string;
  focusKeyword: string;
  secondaryKeywords?: string;
  /** Open the block picker straight away when the list is empty. */
  startOpen?: boolean;
}) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragFromIndex = useRef<number | null>(null);
  const [inserterAt, setInserterAt] = useState<number | null>(
    startOpen && blocks.length === 0 ? 0 : null,
  );
  const options = allowedTypes
    ? BLOCK_TYPE_OPTIONS.filter((o) => allowedTypes.includes(o.type))
    : BLOCK_TYPE_OPTIONS;
  const allCollapsed = blocks.length > 0 && collapsedIds.size === blocks.length;

  function updateBlock(id: string, patch: Partial<CmsBlock>) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? ({ ...b, ...patch } as CmsBlock) : b)));
  }

  function insertBlock(at: number, blockType: BlockTypeKey) {
    setBlocks((prev) => {
      const copy = [...prev];
      copy.splice(at, 0, createDefaultBlock(blockType, prev));
      return copy;
    });
    setInserterAt(null);
  }

  async function removeBlock(block: CmsBlock) {
    const label = BLOCK_TYPE_OPTIONS.find((o) => o.type === block.type)?.label ?? "block";
    if (!(await confirmAction({ title: `Remove this ${label}?`, confirmLabel: "Remove", danger: true }))) return;
    setBlocks((prev) => prev.filter((b) => b.id !== block.id));
  }

  function moveBlock(id: string, dir: -1 | 1) {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const next = idx + dir;
      if (next < 0 || next >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(next, 0, item);
      return copy;
    });
  }

  function reorderBlocks(from: number, to: number) {
    setBlocks((prev) => {
      if (from < 0 || from >= prev.length || to < 0 || to >= prev.length || from === to) {
        return prev;
      }
      const copy = [...prev];
      const [item] = copy.splice(from, 1);
      copy.splice(to, 0, item);
      return copy;
    });
  }

  function duplicateBlock(id: string) {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const clone = { ...structuredClone(prev[idx]), id: newBlockId() } as CmsBlock;
      const copy = [...prev];
      copy.splice(idx + 1, 0, clone);
      return copy;
    });
  }

  function toggleCollapsed(id: string) {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section aria-labelledby="content-heading" className="space-y-2">
      <div className="flex items-end justify-between gap-3 px-1">
        <div>
          <h2 id="content-heading" className="mono-eyebrow text-muted-foreground">
            CONTENT · {blocks.length} BLOCK{blocks.length === 1 ? "" : "S"}
          </h2>
        </div>
        {blocks.length > 1 ? (
          <button
            type="button"
            className="mono-label text-muted-foreground hover:text-foreground"
            onClick={() => setCollapsedIds(allCollapsed ? new Set() : new Set(blocks.map((b) => b.id)))}
          >
            {allCollapsed ? "Expand all" : "Collapse all"}
          </button>
        ) : null}
      </div>

      {blocks.length > 0 ? (
        <BlockInserter
          options={options}
          open={inserterAt === 0}
          onOpen={() => setInserterAt(0)}
          onClose={() => setInserterAt(null)}
          onPick={(t) => insertBlock(0, t)}
        />
      ) : null}

      <ul>
        {blocks.map((block, index) => {
          const collapsed = collapsedIds.has(block.id);
          const option = BLOCK_TYPE_OPTIONS.find((o) => o.type === block.type);
          return (
            <li key={block.id}>
              <div
                className={`overflow-hidden rounded-lg border bg-background transition-opacity ${
                  draggingId === block.id ? "border-foreground/40 opacity-40" : "border-border"
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const from = dragFromIndex.current;
                  dragFromIndex.current = null;
                  setDraggingId(null);
                  if (from !== null) reorderBlocks(from, index);
                }}
              >
                <div className={`flex items-center gap-2 px-2 py-2 ${collapsed ? "" : "border-b border-border/60 bg-muted/30"}`}>
                  <span
                    draggable
                    role="button"
                    aria-label="Drag to reorder"
                    title="Drag to reorder"
                    className="inline-flex h-7 w-5 cursor-grab items-center justify-center text-muted-foreground/60 hover:text-foreground active:cursor-grabbing"
                    onDragStart={(e) => {
                      dragFromIndex.current = index;
                      setDraggingId(block.id);
                      e.dataTransfer.effectAllowed = "move";
                    }}
                    onDragEnd={() => {
                      dragFromIndex.current = null;
                      setDraggingId(null);
                    }}
                  >
                    <Icon d={ICON.grip} />
                  </span>
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    onClick={() => toggleCollapsed(block.id)}
                    aria-expanded={!collapsed}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                      <Icon d={BLOCK_ICONS[block.type]} />
                    </span>
                    <span className="shrink-0 text-[13px] font-medium text-foreground">
                      {option?.label ?? block.type}
                    </span>
                    <span className="truncate text-[13px] text-muted-foreground">{blockSummary(block)}</span>
                    <span
                      className="ml-auto shrink-0 text-muted-foreground transition-transform"
                      style={{ transform: collapsed ? "rotate(-90deg)" : "none" }}
                    >
                      <Icon d={ICON.chevron} />
                    </span>
                  </button>
                  <div className="flex shrink-0 items-center">
                    <IconButton label="Move up" icon={ICON.up} disabled={index === 0} onClick={() => moveBlock(block.id, -1)} />
                    <IconButton
                      label="Move down"
                      icon={ICON.down}
                      disabled={index === blocks.length - 1}
                      onClick={() => moveBlock(block.id, 1)}
                    />
                    <IconButton label="Duplicate" icon={ICON.copy} onClick={() => duplicateBlock(block.id)} />
                    <IconButton label="Remove" icon={ICON.trash} danger onClick={() => removeBlock(block)} />
                  </div>
                </div>
                {collapsed ? null : (
                  <div className="p-4 sm:p-5">
                    <BlockFields
                      block={block}
                      pageTitle={pageTitle}
                      pageContext={pageContext}
                      pageFocusKeyword={focusKeyword}
                      pageSecondaryKeywords={secondaryKeywords}
                      onChange={(patch) => updateBlock(block.id, patch)}
                    />
                  </div>
                )}
              </div>
              {index < blocks.length - 1 ? (
                <BlockInserter
                  options={options}
                  open={inserterAt === index + 1}
                  onOpen={() => setInserterAt(index + 1)}
                  onClose={() => setInserterAt(null)}
                  onPick={(t) => insertBlock(index + 1, t)}
                />
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="pt-2">
        <BlockInserter
          options={options}
          prominent
          open={inserterAt === blocks.length}
          onOpen={() => setInserterAt(blocks.length)}
          onClose={() => setInserterAt(null)}
          onPick={(t) => insertBlock(blocks.length, t)}
        />
      </div>
    </section>
  );
}
