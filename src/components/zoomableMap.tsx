"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";

export type MapDot = { slug: string; title: string; x: number; y: number };

type ViewBox = { x: number; y: number; w: number; h: number };

const MAX_ZOOM = 12;
const DRAG_THRESHOLD = 4; // px; bundan az hareket tıklama sayılır

type Props = {
  width: number;
  height: number;
  dots: MapDot[];
  // Ülke katmanı sunucuda çizilir ve buraya children olarak gelir
  children: ReactNode;
};

export default function ZoomableMap({ width, height, dots, children }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [view, setView] = useState<ViewBox>({ x: 0, y: 0, w: width, h: height });
  const viewRef = useRef(view);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const dragDistance = useRef(0);
  const [showHint, setShowHint] = useState(false);
  const hintTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showHintBriefly = useCallback(() => {
    setShowHint(true);
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setShowHint(false), 1500);
  }, []);

  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const zoom = width / view.w;

  const update = useCallback((next: ViewBox) => {
    viewRef.current = next;
    setView(next);
  }, []);

  // Görünümü harita sınırları içinde tutar
  const clamp = useCallback(
    (v: ViewBox): ViewBox => {
      const w = Math.min(width, Math.max(width / MAX_ZOOM, v.w));
      const h = (w * height) / width;
      return {
        w,
        h,
        x: Math.min(width - w, Math.max(0, v.x)),
        y: Math.min(height - h, Math.max(0, v.y)),
      };
    },
    [width, height]
  );

  // Ekran koordinatını SVG koordinatına çevirir
  const toSvgPoint = useCallback((clientX: number, clientY: number) => {
    const rect = svgRef.current!.getBoundingClientRect();
    const v = viewRef.current;
    return {
      x: v.x + ((clientX - rect.left) / rect.width) * v.w,
      y: v.y + ((clientY - rect.top) / rect.height) * v.h,
    };
  }, []);

  // (cx, cy) noktası ekranda sabit kalacak şekilde yakınlaştırır
  const zoomAt = useCallback(
    (factor: number, cx: number, cy: number) => {
      const v = viewRef.current;
      const next = clamp({ ...v, w: v.w / factor });
      const ratio = next.w / v.w;
      update(clamp({ ...next, x: cx - (cx - v.x) * ratio, y: cy - (cy - v.y) * ratio }));
    },
    [clamp, update]
  );

  const zoomCenter = (factor: number) => {
    const v = viewRef.current;
    zoomAt(factor, v.x + v.w / 2, v.y + v.h / 2);
  };

  // Tekerlek ile zoom. Tamamen uzaktayken dışarı kaydırma sayfayı kaydırmaya devam eder.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      const zoomingOut = e.deltaY > 0;
      if (zoomingOut && viewRef.current.w >= width) return;
      e.preventDefault();
      const p = toSvgPoint(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * 0.002), p.x, p.y);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [width, toSvgPoint, zoomAt]);

  // Dokunmatik: tek parmak sayfayı kaydırır, iki parmak haritayı kaydırır ve yakınlaştırır.
  // Tek parmakla haritada kaydırılınca "iki parmak kullanın" ipucu gösterilir.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let last: { x: number; y: number; distance: number } | null = null;
    let start: { x: number; y: number } | null = null;

    const read = (touches: TouchList) => {
      const [a, b] = [touches[0], touches[1]];
      return {
        x: (a.clientX + b.clientX) / 2,
        y: (a.clientY + b.clientY) / 2,
        distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      };
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        dragDistance.current = 0;
        start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      if (e.touches.length === 2) {
        last = read(e.touches);
        setShowHint(false);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        if (start && Math.hypot(e.touches[0].clientX - start.x, e.touches[0].clientY - start.y) > 10) {
          showHintBriefly();
          start = null;
        }
        return; // preventDefault yok: sayfa normal kaydırılır
      }
      if (e.touches.length !== 2 || !last) return;
      e.preventDefault(); // tarayıcının sayfa zoom'unu engeller
      const next = read(e.touches);
      const rect = svg.getBoundingClientRect();
      const v = viewRef.current;
      // Önce parmakların orta noktasının hareketi kadar kaydır, sonra o noktaya göre yakınlaştır
      update(clamp({ ...v, x: v.x - ((next.x - last.x) / rect.width) * v.w, y: v.y - ((next.y - last.y) / rect.height) * v.h }));
      const mid = toSvgPoint(next.x, next.y);
      zoomAt(next.distance / last.distance, mid.x, mid.y);
      dragDistance.current = DRAG_THRESHOLD;
      last = next;
    };

    const onTouchEnd = (e: TouchEvent) => {
      last = e.touches.length === 2 ? read(e.touches) : null;
    };

    svg.addEventListener("touchstart", onTouchStart, { passive: true });
    svg.addEventListener("touchmove", onTouchMove, { passive: false });
    svg.addEventListener("touchend", onTouchEnd);
    svg.addEventListener("touchcancel", onTouchEnd);
    return () => {
      svg.removeEventListener("touchstart", onTouchStart);
      svg.removeEventListener("touchmove", onTouchMove);
      svg.removeEventListener("touchend", onTouchEnd);
      svg.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [clamp, update, toSvgPoint, zoomAt, showHintBriefly]);

  // Fare ile sürükleyerek kaydırma (dokunmatik yukarıda ayrıca ele alınır)
  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch") return;
    dragStart.current = { x: e.clientX, y: e.clientY };
    dragDistance.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const prev = dragStart.current;
    if (!prev || e.pointerType === "touch") return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    dragStart.current = { x: e.clientX, y: e.clientY };
    dragDistance.current += Math.abs(dx) + Math.abs(dy);
    if (dragDistance.current < DRAG_THRESHOLD) return;
    if (!svgRef.current!.hasPointerCapture(e.pointerId)) svgRef.current!.setPointerCapture(e.pointerId);

    const rect = svgRef.current!.getBoundingClientRect();
    const v = viewRef.current;
    update(clamp({ ...v, x: v.x - (dx / rect.width) * v.w, y: v.y - (dy / rect.height) * v.h }));
  };

  const onPointerUp = () => {
    dragStart.current = null;
  };

  // Sürükleme bittiğinde altta kalan linke tıklanmış sayılmasın
  const onClickCapture = (e: React.MouseEvent) => {
    if (dragDistance.current >= DRAG_THRESHOLD) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    const p = toSvgPoint(e.clientX, e.clientY);
    zoomAt(2, p.x, p.y);
  };

  const buttonClass =
    "flex items-center justify-center w-8 h-8 rounded bg-white/90 dark:bg-slate-800/90 border border-gray-300 dark:border-gray-600 shadow-sm hover:bg-gray-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        role="img"
        aria-label="World map of Multi Hats travel guides"
        className={`w-full h-auto select-none ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onDoubleClick={onDoubleClick}
      >
        {children}

        {/* Noktalar ve etiketler zoom'dan bağımsız olarak ekranda aynı boyutta kalır */}
        <g>
          {dots.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} aria-label={`${p.title} travel guide`} className="group" draggable={false}>
              <circle cx={p.x} cy={p.y} r={8 / zoom} className="fill-transparent cursor-pointer" />
              <circle
                cx={p.x}
                cy={p.y}
                r={3 / zoom}
                className="fill-orange-500 stroke-white dark:stroke-slate-900 group-hover:fill-red-600 transition-colors pointer-events-none"
                strokeWidth={1 / zoom}
              />
              <text
                x={p.x}
                y={p.y - 7 / zoom}
                textAnchor="middle"
                fontSize={11 / zoom}
                className={`font-semibold fill-gray-900 dark:fill-white stroke-white dark:stroke-slate-900 transition-opacity pointer-events-none ${
                  zoom >= 4 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
                style={{ paintOrder: "stroke" }}
                strokeWidth={3 / zoom}
              >
                {p.title}
              </text>
              <title>{p.title}</title>
            </Link>
          ))}
        </g>
      </svg>

      <div
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center bg-black/50 text-white text-base font-medium pointer-events-none transition-opacity duration-300 ${
          showHint ? "opacity-100" : "opacity-0"
        }`}
      >
        Use two fingers to move the map
      </div>

      <div className="absolute top-2 right-2 flex flex-col gap-1">
        <button type="button" className={buttonClass} onClick={() => zoomCenter(1.5)} disabled={zoom >= MAX_ZOOM} aria-label="Zoom in">
          <Plus className="w-4 h-4" />
        </button>
        <button type="button" className={buttonClass} onClick={() => zoomCenter(1 / 1.5)} disabled={zoom <= 1} aria-label="Zoom out">
          <Minus className="w-4 h-4" />
        </button>
        <button type="button" className={buttonClass} onClick={() => update({ x: 0, y: 0, w: width, h: height })} disabled={zoom <= 1} aria-label="Reset zoom">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
