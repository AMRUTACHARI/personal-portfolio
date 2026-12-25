"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Circle,
  Download,
  Eraser,
  Minus,
  MousePointer2,
  Pencil,
  Redo2,
  Square,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

type ToolType =
  | "select"
  | "pencil"
  | "eraser"
  | "rect"
  | "circle"
  | "line"
  | "arrow"
  | "text";

interface Point {
  x: number;
  y: number;
}

type CanvasObject =
  | {
      id: string;
      type: "path";
      points: Point[];
      stroke: string;
      strokeWidth: number;
    }
  | {
      id: string;
      type: "rect" | "circle";
      x: number;
      y: number;
      width: number;
      height: number;
      stroke: string;
      fill: string;
      strokeWidth: number;
    }
  | {
      id: string;
      type: "line" | "arrow";
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke: string;
      strokeWidth: number;
    }
  | {
      id: string;
      type: "text";
      x: number;
      y: number;
      text: string;
      color: string;
      fontSize: number;
      width: number;
      height: number;
    };

interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

type ResizeHandle = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";

const STORAGE_KEY = "amrut-portfolio-canvas-v1";
const STROKE_SWATCHES = ["#141819", "#F59563", "#48B86B", "#2563EB", "#DC2626", "#7C3AED"];
const FILL_SWATCHES = ["transparent", "#FFE4D4", "#E6F6EC", "#DBEAFE", "#FEF3C7", "#F3E8FF"];

const TOOLS: Array<{ id: ToolType; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "select", label: "Select / Move / Resize (V)", icon: MousePointer2 },
  { id: "pencil", label: "Freehand Pencil (P)", icon: Pencil },
  { id: "eraser", label: "Eraser (E)", icon: Eraser },
  { id: "rect", label: "Rectangle (R)", icon: Square },
  { id: "circle", label: "Circle / Ellipse (O)", icon: Circle },
  { id: "line", label: "Straight Line (L)", icon: Minus },
  { id: "arrow", label: "Arrow (A)", icon: ArrowUpRight },
  { id: "text", label: "Insert Text (T)", icon: Type },
];

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function getObjectBounds(obj: CanvasObject): BoundingBox {
  switch (obj.type) {
    case "path": {
      if (obj.points.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const p of obj.points) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      return {
        x: minX,
        y: minY,
        width: Math.max(8, maxX - minX),
        height: Math.max(8, maxY - minY),
      };
    }
    case "rect":
    case "circle": {
      const x = obj.width >= 0 ? obj.x : obj.x + obj.width;
      const y = obj.height >= 0 ? obj.y : obj.y + obj.height;
      return {
        x,
        y,
        width: Math.max(4, Math.abs(obj.width)),
        height: Math.max(4, Math.abs(obj.height)),
      };
    }
    case "line":
    case "arrow": {
      const minX = Math.min(obj.x1, obj.x2);
      const minY = Math.min(obj.y1, obj.y2);
      return {
        x: minX,
        y: minY,
        width: Math.max(8, Math.abs(obj.x2 - obj.x1)),
        height: Math.max(8, Math.abs(obj.y2 - obj.y1)),
      };
    }
    case "text":
      return {
        x: obj.x,
        y: obj.y,
        width: Math.max(30, obj.width),
        height: Math.max(20, obj.height),
      };
  }
}

function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function hitTestObject(obj: CanvasObject, point: Point, tolerance = 10): boolean {
  switch (obj.type) {
    case "path": {
      for (let i = 0; i < obj.points.length; i++) {
        const curr = obj.points[i];
        const prev = obj.points[i - 1] ?? curr;
        if (distanceToSegment(point, prev, curr) <= tolerance + obj.strokeWidth / 2) {
          return true;
        }
      }
      return false;
    }
    case "rect":
    case "circle": {
      const b = getObjectBounds(obj);
      return (
        point.x >= b.x - tolerance &&
        point.x <= b.x + b.width + tolerance &&
        point.y >= b.y - tolerance &&
        point.y <= b.y + b.height + tolerance
      );
    }
    case "line":
    case "arrow":
      return (
        distanceToSegment(point, { x: obj.x1, y: obj.y1 }, { x: obj.x2, y: obj.y2 }) <=
        tolerance + obj.strokeWidth / 2
      );
    case "text": {
      const b = getObjectBounds(obj);
      return (
        point.x >= b.x - 6 &&
        point.x <= b.x + b.width + 6 &&
        point.y >= b.y - 6 &&
        point.y <= b.y + b.height + 6
      );
    }
  }
}

function getHandlePositions(box: BoundingBox): Record<ResizeHandle, Point> {
  return {
    nw: { x: box.x, y: box.y },
    n: { x: box.x + box.width / 2, y: box.y },
    ne: { x: box.x + box.width, y: box.y },
    e: { x: box.x + box.width, y: box.y + box.height / 2 },
    se: { x: box.x + box.width, y: box.y + box.height },
    s: { x: box.x + box.width / 2, y: box.y + box.height },
    sw: { x: box.x, y: box.y + box.height },
    w: { x: box.x, y: box.y + box.height / 2 },
  };
}

function translateObject(obj: CanvasObject, dx: number, dy: number): CanvasObject {
  switch (obj.type) {
    case "path":
      return {
        ...obj,
        points: obj.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
      };
    case "rect":
    case "circle":
      return { ...obj, x: obj.x + dx, y: obj.y + dy };
    case "line":
    case "arrow":
      return {
        ...obj,
        x1: obj.x1 + dx,
        y1: obj.y1 + dy,
        x2: obj.x2 + dx,
        y2: obj.y2 + dy,
      };
    case "text":
      return { ...obj, x: obj.x + dx, y: obj.y + dy };
  }
}

function resizeObjectToBounds(
  orig: CanvasObject,
  origBox: BoundingBox,
  nextBox: BoundingBox
): CanvasObject {
  const safeOrigW = Math.max(1, origBox.width);
  const safeOrigH = Math.max(1, origBox.height);
  const scaleX = nextBox.width / safeOrigW;
  const scaleY = nextBox.height / safeOrigH;

  switch (orig.type) {
    case "path":
      return {
        ...orig,
        points: orig.points.map((p) => ({
          x: nextBox.x + (p.x - origBox.x) * scaleX,
          y: nextBox.y + (p.y - origBox.y) * scaleY,
        })),
      };
    case "rect":
    case "circle":
      return {
        ...orig,
        x: nextBox.x,
        y: nextBox.y,
        width: nextBox.width,
        height: nextBox.height,
      };
    case "line":
    case "arrow":
      return {
        ...orig,
        x1: nextBox.x + (orig.x1 - origBox.x) * scaleX,
        y1: nextBox.y + (orig.y1 - origBox.y) * scaleY,
        x2: nextBox.x + (orig.x2 - origBox.x) * scaleX,
        y2: nextBox.y + (orig.y2 - origBox.y) * scaleY,
      };
    case "text": {
      const nextFont = Math.max(12, Math.min(72, Math.round(orig.fontSize * scaleY)));
      return {
        ...orig,
        x: nextBox.x,
        y: nextBox.y,
        fontSize: nextFont,
        width: Math.max(30, nextBox.width),
        height: Math.max(20, nextBox.height),
      };
    }
  }
}

function drawObject(ctx: CanvasRenderingContext2D, obj: CanvasObject): void {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (obj.type) {
    case "path": {
      if (obj.points.length === 0) break;
      ctx.strokeStyle = obj.stroke;
      ctx.lineWidth = obj.strokeWidth;
      ctx.beginPath();
      ctx.moveTo(obj.points[0].x, obj.points[0].y);
      if (obj.points.length === 1) {
        ctx.lineTo(obj.points[0].x + 0.01, obj.points[0].y + 0.01);
      } else {
        for (let i = 1; i < obj.points.length - 1; i++) {
          const midX = (obj.points[i].x + obj.points[i + 1].x) / 2;
          const midY = (obj.points[i].y + obj.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(obj.points[i].x, obj.points[i].y, midX, midY);
        }
        const last = obj.points[obj.points.length - 1];
        ctx.lineTo(last.x, last.y);
      }
      ctx.stroke();
      break;
    }
    case "rect": {
      const b = getObjectBounds(obj);
      ctx.lineWidth = obj.strokeWidth;
      ctx.strokeStyle = obj.stroke;
      if (obj.fill !== "transparent") {
        ctx.fillStyle = obj.fill;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.width, b.height, 8);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.width, b.height, 8);
      ctx.stroke();
      break;
    }
    case "circle": {
      const b = getObjectBounds(obj);
      ctx.lineWidth = obj.strokeWidth;
      ctx.strokeStyle = obj.stroke;
      ctx.beginPath();
      ctx.ellipse(
        b.x + b.width / 2,
        b.y + b.height / 2,
        b.width / 2,
        b.height / 2,
        0,
        0,
        Math.PI * 2
      );
      if (obj.fill !== "transparent") {
        ctx.fillStyle = obj.fill;
        ctx.fill();
      }
      ctx.stroke();
      break;
    }
    case "line": {
      ctx.strokeStyle = obj.stroke;
      ctx.lineWidth = obj.strokeWidth;
      ctx.beginPath();
      ctx.moveTo(obj.x1, obj.y1);
      ctx.lineTo(obj.x2, obj.y2);
      ctx.stroke();
      break;
    }
    case "arrow": {
      ctx.strokeStyle = obj.stroke;
      ctx.fillStyle = obj.stroke;
      ctx.lineWidth = obj.strokeWidth;
      ctx.beginPath();
      ctx.moveTo(obj.x1, obj.y1);
      ctx.lineTo(obj.x2, obj.y2);
      ctx.stroke();

      const angle = Math.atan2(obj.y2 - obj.y1, obj.x2 - obj.x1);
      const headLen = Math.max(11, obj.strokeWidth * 3.2);
      ctx.beginPath();
      ctx.moveTo(obj.x2, obj.y2);
      ctx.lineTo(
        obj.x2 - headLen * Math.cos(angle - Math.PI / 6),
        obj.y2 - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        obj.x2 - headLen * Math.cos(angle + Math.PI / 6),
        obj.y2 - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "text": {
      ctx.fillStyle = obj.color;
      ctx.font = `600 ${obj.fontSize}px sans-serif`;
      ctx.textBaseline = "top";
      ctx.fillText(obj.text, obj.x, obj.y);
      break;
    }
  }
  ctx.restore();
}

export function DrawingCanvas() {
  const reducedMotion = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [tool, setTool] = useState<ToolType>("pencil");
  const [strokeColor, setStrokeColor] = useState("#141819");
  const [fillColor, setFillColor] = useState("transparent");
  const [brushSize, setBrushSize] = useState(4);

  const [objects, setObjects] = useState<CanvasObject[]>([]);
  const [history, setHistory] = useState<CanvasObject[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftObject, setDraftObject] = useState<CanvasObject | null>(null);

  // Inline text insertion state
  const [textInputPos, setTextInputPos] = useState<Point | null>(null);
  const [textDraft, setTextDraft] = useState("");
  const textInputRef = useRef<HTMLInputElement | null>(null);

  // Drag / Resize / Erase session refs
  const interactionRef = useRef<
    | { kind: "none" }
    | { kind: "draw"; start: Point; currentId: string }
    | { kind: "move"; start: Point; origObject: CanvasObject }
    | { kind: "resize"; handle: ResizeHandle; start: Point; origObject: CanvasObject; origBox: BoundingBox }
    | { kind: "erase"; erasedAny: boolean; latestObjects: CanvasObject[] }
  >({ kind: "none" });

  // Load persisted strokes once on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CanvasObject[];
        if (Array.isArray(parsed)) {
          setObjects(parsed);
          setHistory([parsed]);
          setHistoryIndex(0);
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
  }, []);

  // Persist objects
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(objects));
    } catch {
      // Ignore storage quota errors
    }
  }, [objects]);

  const commitHistory = useCallback(
    (nextObjects: CanvasObject[]) => {
      setObjects(nextObjects);
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const updated = [...sliced, nextObjects].slice(-50);
        setHistoryIndex(updated.length - 1);
        return updated;
      });
    },
    [historyIndex]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setObjects(history[nextIdx]);
    setSelectedId(null);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setObjects(history[nextIdx]);
    setSelectedId(null);
  }, [history, historyIndex]);

  const handleClear = useCallback(() => {
    if (objects.length === 0) return;
    commitHistory([]);
    setSelectedId(null);
  }, [objects.length, commitHistory]);

  const handleDeleteSelected = useCallback(() => {
    if (!selectedId) return;
    const filtered = objects.filter((o) => o.id !== selectedId);
    commitHistory(filtered);
    setSelectedId(null);
  }, [selectedId, objects, commitHistory]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") {
        if (e.key === "Escape") {
          setTextInputPos(null);
          setTextDraft("");
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }

      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        e.preventDefault();
        handleDeleteSelected();
        return;
      }

      if (e.key === "Escape") {
        setSelectedId(null);
        setTextInputPos(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndo, handleRedo, handleDeleteSelected, selectedId]);

  // Render high-DPI canvas
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    for (const obj of objects) {
      drawObject(ctx, obj);
    }

    if (draftObject) {
      drawObject(ctx, draftObject);
    }

    // Draw selection bounding box + 8 resize handles
    if (selectedId) {
      const selected = objects.find((o) => o.id === selectedId);
      if (selected) {
        const box = getObjectBounds(selected);
        const pad = 6;
        const selBox: BoundingBox = {
          x: box.x - pad,
          y: box.y - pad,
          width: box.width + pad * 2,
          height: box.height + pad * 2,
        };

        ctx.save();
        ctx.strokeStyle = "#F59563";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(selBox.x, selBox.y, selBox.width, selBox.height);
        ctx.setLineDash([]);

        const handles = getHandlePositions(selBox);
        for (const pt of Object.values(handles)) {
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = "#141819";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.rect(pt.x - 4.5, pt.y - 4.5, 9, 9);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    ctx.restore();
  }, [objects, draftObject, selectedId]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  useEffect(() => {
    const onResize = () => renderCanvas();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderCanvas]);

  const getPointerPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const commitText = () => {
    if (!textInputPos) return;
    const value = textDraft.trim();
    if (value) {
      const fontSize = Math.max(16, brushSize * 3 + 10);
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      let measuredW = value.length * fontSize * 0.6;
      if (ctx) {
        ctx.save();
        ctx.font = `600 ${fontSize}px sans-serif`;
        measuredW = ctx.measureText(value).width;
        ctx.restore();
      }
      const newTextObj: CanvasObject = {
        id: createId(),
        type: "text",
        x: textInputPos.x,
        y: textInputPos.y,
        text: value,
        color: strokeColor,
        fontSize,
        width: Math.max(30, measuredW),
        height: fontSize * 1.25,
      };
      commitHistory([...objects, newTextObj]);
      setSelectedId(newTextObj.id);
    }
    setTextInputPos(null);
    setTextDraft("");
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getPointerPoint(e);

    if (textInputPos) {
      commitText();
    }

    if (tool === "text") {
      setSelectedId(null);
      setTextInputPos(point);
      setTextDraft("");
      window.setTimeout(() => textInputRef.current?.focus(), 20);
      return;
    }

    if (tool === "select") {
      // First check resize handles of currently selected object
      if (selectedId) {
        const selected = objects.find((o) => o.id === selectedId);
        if (selected) {
          const box = getObjectBounds(selected);
          const selBox: BoundingBox = {
            x: box.x - 6,
            y: box.y - 6,
            width: box.width + 12,
            height: box.height + 12,
          };
          const handles = getHandlePositions(selBox);
          for (const [handleKey, pt] of Object.entries(handles) as Array<[ResizeHandle, Point]>) {
            if (Math.hypot(point.x - pt.x, point.y - pt.y) <= 9) {
              interactionRef.current = {
                kind: "resize",
                handle: handleKey,
                start: point,
                origObject: selected,
                origBox: box,
              };
              return;
            }
          }
        }
      }

      // Hit-test topmost object
      const hit = [...objects].reverse().find((obj) => hitTestObject(obj, point));
      if (hit) {
        setSelectedId(hit.id);
        interactionRef.current = {
          kind: "move",
          start: point,
          origObject: hit,
        };
      } else {
        setSelectedId(null);
        interactionRef.current = { kind: "none" };
      }
      return;
    }

    setSelectedId(null);

    if (tool === "eraser") {
      const remaining = objects.filter((obj) => !hitTestObject(obj, point, Math.max(10, brushSize * 2)));
      const erasedAny = remaining.length !== objects.length;
      if (erasedAny) setObjects(remaining);
      interactionRef.current = {
        kind: "erase",
        erasedAny,
        latestObjects: remaining,
      };
      return;
    }

    const id = createId();
    interactionRef.current = { kind: "draw", start: point, currentId: id };

    if (tool === "pencil") {
      setDraftObject({
        id,
        type: "path",
        points: [point],
        stroke: strokeColor,
        strokeWidth: brushSize,
      });
    } else if (tool === "rect" || tool === "circle") {
      setDraftObject({
        id,
        type: tool,
        x: point.x,
        y: point.y,
        width: 1,
        height: 1,
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth: brushSize,
      });
    } else if (tool === "line" || tool === "arrow") {
      setDraftObject({
        id,
        type: tool,
        x1: point.x,
        y1: point.y,
        x2: point.x,
        y2: point.y,
        stroke: strokeColor,
        strokeWidth: brushSize,
      });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const point = getPointerPoint(e);
    const session = interactionRef.current;

    if (session.kind === "none") return;

    if (session.kind === "erase") {
      const remaining = session.latestObjects.filter(
        (obj) => !hitTestObject(obj, point, Math.max(10, brushSize * 2))
      );
      if (remaining.length !== session.latestObjects.length) {
        session.erasedAny = true;
        session.latestObjects = remaining;
        setObjects(remaining);
      }
      return;
    }

    if (session.kind === "move") {
      const dx = point.x - session.start.x;
      const dy = point.y - session.start.y;
      const moved = translateObject(session.origObject, dx, dy);
      setObjects((prev) => prev.map((o) => (o.id === moved.id ? moved : o)));
      return;
    }

    if (session.kind === "resize") {
      const { handle, start, origBox, origObject } = session;
      const dx = point.x - start.x;
      const dy = point.y - start.y;

      let left = origBox.x;
      let top = origBox.y;
      let right = origBox.x + origBox.width;
      let bottom = origBox.y + origBox.height;

      if (handle.includes("w")) left = Math.min(right - 12, origBox.x + dx);
      if (handle.includes("e")) right = Math.max(left + 12, origBox.x + origBox.width + dx);
      if (handle.includes("n")) top = Math.min(bottom - 12, origBox.y + dy);
      if (handle.includes("s")) bottom = Math.max(top + 12, origBox.y + origBox.height + dy);

      const resized = resizeObjectToBounds(origObject, origBox, {
        x: left,
        y: top,
        width: right - left,
        height: bottom - top,
      });
      setObjects((prev) => prev.map((o) => (o.id === resized.id ? resized : o)));
      return;
    }

    if (session.kind === "draw") {
      setDraftObject((prev) => {
        if (!prev) return prev;
        if (prev.type === "path") {
          return { ...prev, points: [...prev.points, point] };
        }
        if (prev.type === "rect" || prev.type === "circle") {
          return {
            ...prev,
            width: point.x - session.start.x,
            height: point.y - session.start.y,
          };
        }
        if (prev.type === "line" || prev.type === "arrow") {
          return {
            ...prev,
            x2: point.x,
            y2: point.y,
          };
        }
        return prev;
      });
    }
  };

  const handlePointerUp = () => {
    const session = interactionRef.current;

    if (session.kind === "draw" && draftObject) {
      commitHistory([...objects, draftObject]);
      setDraftObject(null);
    } else if (session.kind === "move" || session.kind === "resize") {
      commitHistory(objects);
    } else if (session.kind === "erase" && session.erasedAny) {
      commitHistory(session.latestObjects);
    }

    interactionRef.current = { kind: "none" };
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = 2;
    const out = document.createElement("canvas");
    out.width = Math.round(rect.width * scale);
    out.height = Math.round(rect.height * scale);
    const ctx = out.getContext("2d");
    if (!ctx) return;

    ctx.scale(scale, scale);
    // White background with subtle dots
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(20, 24, 25, 0.14)";
    for (let x = 10; x < rect.width; x += 20) {
      for (let y = 10; y < rect.height; y += 20) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const obj of objects) {
      drawObject(ctx, obj);
    }

    const link = document.createElement("a");
    link.download = "amrut-achari-whiteboard.png";
    link.href = out.toDataURL("image/png");
    link.click();
  };

  const cursorClass =
    tool === "select"
      ? "cursor-default"
      : tool === "text"
        ? "cursor-text"
        : tool === "eraser"
          ? "cursor-cell"
          : "cursor-crosshair";

  return (
    <section
      aria-label="Interactive Drawing Board"
      className="mx-auto max-w-[1040px] px-4 pb-20 sm:px-6 md:pb-28"
    >
      {/* Handwritten annotation + arrow */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-3 flex items-end gap-2 pl-3 sm:pl-8"
      >
        <span className="text-hand -rotate-3 text-[var(--accent-orange)]">
          Doodle here
        </span>
        <svg
          width="48"
          height="32"
          viewBox="0 0 48 32"
          fill="none"
          aria-hidden="true"
          className="translate-y-1 text-[var(--accent-orange)]"
        >
          <motion.path
            d="M4 6C20 4 32 10 38 26M38 26L30 22M38 26L43 18"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          />
        </svg>
        <span className="ml-auto hidden font-mono text-xs text-[var(--text-secondary)] sm:inline">
          Ctrl/Cmd + Z undo · Del remove selected
        </span>
      </motion.div>

      {/* Main Whiteboard Container */}
      <motion.div
        ref={containerRef}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white shadow-card"
      >
        {/* Top Floating-style Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E5DF] bg-[#FAF9F6]/95 px-2.5 py-2.5 text-[#141819] backdrop-blur-sm sm:px-4">
          {/* Primary drawing tools */}
          <div className="flex max-w-full items-center gap-1 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0" role="toolbar" aria-label="Drawing Tools">
            {TOOLS.map((item) => {
              const Icon = item.icon;
              const active = tool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTool(item.id);
                    if (item.id !== "select") setSelectedId(null);
                  }}
                  title={item.label}
                  aria-label={item.label}
                  aria-pressed={active}
                  className={cn(
                    "group relative flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-xl transition-all duration-150",
                    active
                      ? "bg-[#F59563] text-[#141819] shadow-sm ring-1 ring-[#141819]/20"
                      : "text-[#454747] hover:bg-[#EFECE6] hover:text-[#141819]"
                  )}
                >
                  <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                </button>
              );
            })}
          </div>

          {/* Stroke & Fill Color + Thickness */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Stroke Color */}
            <div className="flex items-center gap-1.5">
              <span className="hidden text-[11px] font-semibold uppercase tracking-wider text-[#454747] lg:inline">
                Stroke
              </span>
              <div className="flex items-center gap-1">
                {STROKE_SWATCHES.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => setStrokeColor(swatch)}
                    title={`Stroke color ${swatch}`}
                    aria-label={`Stroke color ${swatch}`}
                    className={cn(
                      "h-5 w-5 rounded-full border transition-transform hover:scale-110",
                      strokeColor === swatch
                        ? "scale-110 border-[#141819] ring-2 ring-[#F59563]"
                        : "border-[#D6D2C9]"
                    )}
                    style={{ backgroundColor: swatch }}
                  />
                ))}
                <label
                  title="Custom stroke color"
                  className="relative flex h-5 w-5 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#D6D2C9] bg-gradient-to-tr from-[#F59563] via-[#48B86B] to-[#2563EB]"
                >
                  <input
                    type="color"
                    aria-label="Custom stroke color"
                    value={strokeColor}
                    onChange={(e) => setStrokeColor(e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>

            <div className="hidden h-5 w-px bg-[#E8E5DF] sm:block" />

            {/* Fill Color */}
            <div className="flex items-center gap-1.5">
              <span className="hidden text-[11px] font-semibold uppercase tracking-wider text-[#454747] lg:inline">
                Fill
              </span>
              <div className="flex items-center gap-1">
                {FILL_SWATCHES.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => setFillColor(swatch)}
                    title={swatch === "transparent" ? "No fill" : `Fill color ${swatch}`}
                    aria-label={swatch === "transparent" ? "No fill" : `Fill color ${swatch}`}
                    className={cn(
                      "relative h-5 w-5 rounded-full border transition-transform hover:scale-110",
                      fillColor === swatch
                        ? "scale-110 border-[#141819] ring-2 ring-[#F59563]"
                        : "border-[#D6D2C9]"
                    )}
                    style={{
                      backgroundColor: swatch === "transparent" ? "#FFFFFF" : swatch,
                    }}
                  >
                    {swatch === "transparent" && (
                      <span className="absolute inset-0 m-auto h-[1.5px] w-4 -rotate-45 bg-red-500" />
                    )}
                  </button>
                ))}
                <label
                  title="Custom fill color"
                  className="relative flex h-5 w-5 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#D6D2C9] bg-[#FAF9F6] text-[10px] font-bold text-[#454747]"
                >
                  +
                  <input
                    type="color"
                    aria-label="Custom fill color"
                    value={fillColor === "transparent" ? "#FFE4D4" : fillColor}
                    onChange={(e) => setFillColor(e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>

            <div className="hidden h-5 w-px bg-[#E8E5DF] sm:block" />

            {/* Brush Thickness */}
            <div className="flex items-center gap-2">
              <label htmlFor="canvas-stroke-width" className="text-[11px] font-semibold text-[#454747]">
                {brushSize}px
              </label>
              <input
                id="canvas-stroke-width"
                type="range"
                min={1}
                max={20}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                aria-label="Brush thickness"
                className="h-1.5 w-16 cursor-pointer accent-[#F59563] sm:w-20"
              />
            </div>
          </div>

          {/* History + Export actions */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              title="Undo (Ctrl/Cmd + Z)"
              aria-label="Undo"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#454747] transition-colors hover:bg-[#EFECE6] disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              title="Redo (Ctrl/Cmd + Shift + Z)"
              aria-label="Redo"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#454747] transition-colors hover:bg-[#EFECE6] disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" />
            </button>
            {selectedId && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                title="Delete selected object (Del)"
                aria-label="Delete selected object"
                className="flex h-8 items-center gap-1 rounded-lg bg-red-50 px-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Delete</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClear}
              disabled={objects.length === 0}
              title="Clear canvas"
              aria-label="Clear canvas"
              className="flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#454747] transition-colors hover:bg-[#EFECE6] disabled:opacity-35"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              title="Download drawing as PNG"
              aria-label="Download drawing as PNG"
              className="flex h-8 items-center gap-1.5 rounded-xl bg-[#141819] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#F59563] hover:text-[#141819]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PNG</span>
            </button>
          </div>
        </div>

        {/* Drawing Surface */}
        <div
          data-cursor="canvas"
          className="bg-dotted-board relative h-[320px] w-full select-none sm:h-[460px] md:h-[540px]"
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn("h-full w-full touch-none", cursorClass)}
          />

          {/* Subtle watermark hint when canvas is empty */}
          {objects.length === 0 && !draftObject && !textInputPos && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
              <p className="text-hand text-2xl text-[#141819]/40 sm:text-3xl">
                Sketch a wireframe, draw an arrow, or drop a note...
              </p>
              <span className="font-mono text-xs text-[#454747]/55">
                Your doodles persist automatically in localStorage
              </span>
            </div>
          )}

          {/* Inline Text Insertion Box */}
          {textInputPos && (
            <input
              ref={textInputRef}
              type="text"
              value={textDraft}
              onChange={(e) => setTextDraft(e.target.value)}
              onBlur={commitText}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitText();
                } else if (e.key === "Escape") {
                  setTextInputPos(null);
                  setTextDraft("");
                }
              }}
              placeholder="Type & press Enter..."
              style={{
                left: `${Math.min(
                  Math.max(12, textInputPos.x),
                  Math.max(12, (containerRef.current?.clientWidth || 320) - 196)
                )}px`,
                top: `${Math.max(12, textInputPos.y)}px`,
                color: strokeColor,
                fontSize: `${Math.max(16, brushSize * 3 + 10)}px`,
              }}
              className="absolute z-20 min-w-[180px] rounded-lg border-2 border-[#F59563] bg-white/95 px-2.5 py-1 font-semibold shadow-sm focus:outline-none"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
