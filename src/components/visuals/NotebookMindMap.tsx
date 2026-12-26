"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Maximize2,
  Minimize2,
  Network,
  X,
} from "lucide-react";

export interface MindMapNode {
  id: string;
  label: string;
  detail?: string;
  href?: string;
  children?: MindMapNode[];
}

interface PlacedNode {
  node: MindMapNode;
  depth: number;
  x: number;
  y: number;
  width: number;
  height: number;
  parentId?: string;
}

interface Edge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  depth: number;
}

// NotebookLM pastel palette by depth (Light + Dark mode)
const DEPTH_STYLE = [
  // Depth 0: Soft Lavender / Periwinkle (Root)
  {
    pill: "bg-[#c7d2fe] hover:bg-[#b8c6fe] text-slate-900 border-[#a5b4fc] dark:bg-indigo-900/80 dark:hover:bg-indigo-800 dark:text-indigo-50 dark:border-indigo-500/70",
    toggle: "bg-[#c7d2fe] hover:bg-[#a5b4fc] text-slate-800 dark:bg-indigo-800 dark:text-indigo-100",
    stroke: "#818cf8",
  },
  // Depth 1: Soft Sky Blue
  {
    pill: "bg-[#bfdbfe] hover:bg-[#aed0fd] text-slate-900 border-[#93c5fd] dark:bg-sky-900/75 dark:hover:bg-sky-800 dark:text-sky-50 dark:border-sky-500/70",
    toggle: "bg-[#bfdbfe] hover:bg-[#93c5fd] text-slate-800 dark:bg-sky-800 dark:text-sky-100",
    stroke: "#60a5fa",
  },
  // Depth 2: Soft Mint Teal
  {
    pill: "bg-[#99e2d0] hover:bg-[#82dac5] text-slate-900 border-[#6ee7b7] dark:bg-teal-900/75 dark:hover:bg-teal-800 dark:text-teal-50 dark:border-teal-500/70",
    toggle: "bg-[#99e2d0] hover:bg-[#6ee7b7] text-slate-800 dark:bg-teal-800 dark:text-teal-100",
    stroke: "#34d399",
  },
  // Depth 3+: Soft Warm Butter / Amber
  {
    pill: "bg-[#fde68a] hover:bg-[#fcd34d] text-slate-900 border-[#f59e0b]/60 dark:bg-amber-900/70 dark:hover:bg-amber-800 dark:text-amber-50 dark:border-amber-500/70",
    toggle: "bg-[#fde68a] hover:bg-[#fcd34d] text-slate-800 dark:bg-amber-800 dark:text-amber-100",
    stroke: "#f59e0b",
  },
];

function computeLayout(
  root: MindMapNode,
  expanded: Set<string>,
  compact: boolean
): {
  nodes: PlacedNode[];
  edges: Edge[];
  canvasWidth: number;
  canvasHeight: number;
} {
  const colW = compact ? 185 : 215;
  const colGap = compact ? 64 : 78;
  const rowH = compact ? 46 : 52;
  const padX = 16;
  const padY = 16;

  const nodes: PlacedNode[] = [];
  const edges: Edge[] = [];
  let leafCursor = 0;

  function place(node: MindMapNode, depth: number): PlacedNode {
    const hasKids = Boolean(node.children && node.children.length > 0);
    const isExp = hasKids && expanded.has(node.id);
    const x = padX + depth * (colW + colGap);
    const width = colW;
    const height = compact ? 38 : 42;

    let y: number;
    if (isExp && node.children && node.children.length > 0) {
      const placedKids = node.children.map((child) => place(child, depth + 1));
      const firstY = placedKids[0].y;
      const lastY = placedKids[placedKids.length - 1].y;
      y = (firstY + lastY) / 2;

      const parentEdgeStartX = x + width + 24; // starts right after the circular toggle button
      const parentEdgeStartY = y + height / 2;
      for (const pk of placedKids) {
        edges.push({
          id: `${node.id}->${pk.node.id}`,
          x1: parentEdgeStartX,
          y1: parentEdgeStartY,
          x2: pk.x,
          y2: pk.y + pk.height / 2,
          depth,
        });
      }
    } else {
      y = padY + leafCursor * rowH;
      leafCursor += 1;
    }

    const placed: PlacedNode = { node, depth, x, y, width, height };
    nodes.push(placed);
    return placed;
  }

  place(root, 0);

  let maxX = 0;
  let maxY = 0;
  for (const n of nodes) {
    maxX = Math.max(maxX, n.x + n.width + 36);
    maxY = Math.max(maxY, n.y + n.height + padY);
  }

  return {
    nodes,
    edges,
    canvasWidth: Math.max(420, maxX),
    canvasHeight: Math.max(120, maxY),
  };
}

function collectIdsUpToDepth(
  node: MindMapNode,
  maxDepth: number,
  depth = 0,
  acc: string[] = []
): string[] {
  if (depth <= maxDepth && node.children && node.children.length > 0) {
    acc.push(node.id);
    for (const c of node.children) {
      collectIdsUpToDepth(c, maxDepth, depth + 1, acc);
    }
  }
  return acc;
}

export function NotebookMindMap({
  root,
  isEn,
  defaultExpandDepth = 1,
  compact = false,
  headerLabel,
}: {
  root: MindMapNode;
  isEn: boolean;
  defaultExpandDepth?: number;
  compact?: boolean;
  headerLabel?: string;
}) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    collectIdsUpToDepth(root, defaultExpandDepth)
  );
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const expandedSet = useMemo(() => new Set(expandedIds), [expandedIds]);

  const { nodes, edges, canvasWidth, canvasHeight } = useMemo(
    () => computeLayout(root, expandedSet, compact && !fullscreen),
    [root, expandedSet, compact, fullscreen]
  );

  const toggleNode = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedIds(collectIdsUpToDepth(root, 6));
  };

  const collapseToRoot = () => {
    setExpandedIds([root.id]);
    setSelectedNode(null);
  };

  const renderCanvas = (isModal: boolean) => (
    <div
      className={`rounded-2xl border border-indigo-200/90 dark:border-indigo-800/70 bg-white dark:bg-slate-950 overflow-hidden shadow-2xs ${
        isModal ? "h-full flex flex-col" : ""
      }`}
    >
      {/* Header Toolbar */}
      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-sky-50/70 to-teal-50/70 dark:from-indigo-950/50 dark:via-slate-900 dark:to-teal-950/35 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-900 dark:text-indigo-200">
          <Network className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>
            {headerLabel ||
              (isEn
                ? "Interactive Mind Map (Click > to expand)"
                : "अन्तर्क्रियात्मक माइन्ड म्याप (> क्लिक गरी खोल्नुहोस्)")}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={expandAll}
            className="px-2 py-0.5 rounded-lg bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 transition"
          >
            {isEn ? "Expand All" : "सबै खोल्नुहोस्"}
          </button>
          <button
            type="button"
            onClick={collapseToRoot}
            className="px-2 py-0.5 rounded-lg bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 transition"
          >
            {isEn ? "Reset" : "सङ्कुचित"}
          </button>
          {!isModal ? (
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="p-1 rounded-lg bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition"
              title={isEn ? "Fullscreen Mind Map" : "पूर्ण स्क्रिन माइन्ड म्याप"}
              aria-label="Fullscreen Mind Map"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="p-1 rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition"
              aria-label="Close fullscreen"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Mind Map Canvas */}
      <div
        className={`overflow-x-auto thin-scroll bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:18px_18px] ${
          isModal ? "flex-1 overflow-y-auto p-4" : "p-2.5"
        }`}
      >
        <div
          className="relative"
          style={{ width: `${canvasWidth}px`, height: `${canvasHeight}px` }}
        >
          {/* Smooth Cubic Bezier Connectors */}
          <svg
            width={canvasWidth}
            height={canvasHeight}
            className="absolute inset-0 pointer-events-none"
          >
            {edges.map((e) => {
              const midX = (e.x1 + e.x2) / 2;
              const style = DEPTH_STYLE[Math.min(e.depth, DEPTH_STYLE.length - 1)];
              return (
                <path
                  key={e.id}
                  d={`M ${e.x1} ${e.y1} C ${midX} ${e.y1}, ${midX} ${e.y2}, ${e.x2} ${e.y2}`}
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              );
            })}
          </svg>

          {/* Interactive Pastel Pill Nodes + Circular (< / >) Toggle Badges */}
          {nodes.map(({ node, depth, x, y, width, height }) => {
            const st = DEPTH_STYLE[Math.min(depth, DEPTH_STYLE.length - 1)];
            const hasKids = Boolean(node.children && node.children.length > 0);
            const isExp = hasKids && expandedSet.has(node.id);
            const isSelected = selectedNode?.id === node.id;

            return (
              <div
                key={node.id}
                style={{
                  position: "absolute",
                  left: `${x}px`,
                  top: `${y}px`,
                  height: `${height}px`,
                }}
                className="flex items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNode(node);
                    if (hasKids) toggleNode(node.id);
                  }}
                  style={{ width: `${width}px`, height: `${height}px` }}
                  className={`px-3 rounded-xl border text-left text-[11.5px] font-bold leading-tight shadow-2xs transition-all flex items-center justify-between gap-1.5 ${
                    st.pill
                  } ${
                    isSelected
                      ? "ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-slate-950"
                      : ""
                  }`}
                  title={node.detail || node.label}
                >
                  <span className="line-clamp-2">{node.label}</span>
                </button>

                {hasKids && (
                  <button
                    type="button"
                    onClick={() => toggleNode(node.id)}
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 shadow-2xs transition-transform active:scale-90 ${st.toggle}`}
                    aria-label={isExp ? "Collapse branch" : "Expand branch"}
                    title={
                      isExp
                        ? isEn
                          ? "Collapse"
                          : "बन्द गर्नुहोस्"
                        : isEn
                        ? "Expand"
                        : "खोल्नुहोस्"
                    }
                  >
                    {isExp ? (
                      <ChevronLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Detail Strip */}
      {selectedNode?.detail && (
        <div className="px-3.5 py-2.5 border-t border-indigo-100 dark:border-slate-800 bg-indigo-50/70 dark:bg-indigo-950/35 flex items-start justify-between gap-2 text-xs">
          <div className="space-y-0.5 min-w-0">
            <div className="font-extrabold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>{selectedNode.label}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {selectedNode.detail}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {selectedNode.href && (
              <a
                href={selectedNode.href}
                onClick={() => setFullscreen(false)}
                className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[10.5px] font-bold hover:bg-indigo-700"
              >
                {isEn ? "Jump ↓" : "जानुहोस् ↓"}
              </a>
            )}
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              aria-label="Close detail"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="my-2.5">
      {renderCanvas(false)}

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
          onClick={() => setFullscreen(false)}
        >
          <div
            className="w-full max-w-6xl h-[86vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderCanvas(true)}
          </div>
        </div>
      )}
    </div>
  );
}
