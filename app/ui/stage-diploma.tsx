"use client";

import { useEffect, useRef, useState } from "react";

export type DiplomaTemplate =
  | "stage-1"
  | "stage-2"
  | "stage-3"
  | "stage-4"
  | "stage-5";

const TEMPLATES: Record<
  DiplomaTemplate,
  {
    src: string;
    aspect: string;
    nameX: number;
    nameY: number;
    nameMaxWidth: number;
    backdrop: string;
    canvasBg: string;
    ring: string;
    button: string;
    confetti: string[];
    filePrefix: string;
  }
> = {
  "stage-1": {
    src: "/certificates/certificat-felicitations.jpg",
    aspect: "1024 / 688",
    nameX: 0.258,
    nameY: 0.438,
    nameMaxWidth: 0.68,
    backdrop: "rgba(252, 244, 220, 0.94)",
    canvasBg: "#f7efd6",
    ring: "ring-amber-400/70",
    button:
      "border-amber-700/40 bg-amber-50 text-amber-950 hover:bg-amber-100",
    confetti: ["#d4af37", "#f5e6a3", "#1e3a8a", "#3f6212", "#ffffff", "#b45309"],
    filePrefix: "certificat-stage-1",
  },
  "stage-2": {
    src: "/certificates/certificat-stage-2.jpg",
    aspect: "1024 / 896",
    nameX: 0.255,
    nameY: 0.428,
    nameMaxWidth: 0.7,
    backdrop: "rgba(226, 240, 255, 0.94)",
    canvasBg: "#e8f2fc",
    ring: "ring-sky-400/70",
    button: "border-sky-700/40 bg-sky-50 text-sky-950 hover:bg-sky-100",
    confetti: ["#2563eb", "#7dd3fc", "#1e3a8a", "#d4af37", "#ffffff", "#38bdf8"],
    filePrefix: "certificat-stage-2",
  },
  "stage-3": {
    src: "/certificates/certificat-stage-3.jpg",
    aspect: "1024 / 975",
    nameX: 0.255,
    nameY: 0.428,
    nameMaxWidth: 0.7,
    backdrop: "rgba(252, 236, 238, 0.94)",
    canvasBg: "#fcecee",
    ring: "ring-rose-400/70",
    button: "border-rose-700/40 bg-rose-50 text-rose-950 hover:bg-rose-100",
    confetti: ["#be123c", "#fb7185", "#9f1239", "#d4af37", "#ffffff", "#fecdd3"],
    filePrefix: "certificat-stage-3",
  },
  "stage-4": {
    src: "/certificates/certificat-stage-4.jpg",
    aspect: "1024 / 691",
    nameX: 0.258,
    nameY: 0.438,
    nameMaxWidth: 0.68,
    backdrop: "rgba(243, 232, 255, 0.94)",
    canvasBg: "#f3e8ff",
    ring: "ring-violet-400/70",
    button:
      "border-violet-700/40 bg-violet-50 text-violet-950 hover:bg-violet-100",
    confetti: ["#7c3aed", "#c4b5fd", "#5b21b6", "#d4af37", "#ffffff", "#e9d5ff"],
    filePrefix: "certificat-stage-4",
  },
  "stage-5": {
    src: "/certificates/certificat-stage-5.jpg",
    aspect: "1024 / 952",
    nameX: 0.255,
    nameY: 0.428,
    nameMaxWidth: 0.7,
    backdrop: "rgba(232, 245, 233, 0.94)",
    canvasBg: "#e8f5e9",
    ring: "ring-emerald-400/70",
    button:
      "border-emerald-700/40 bg-emerald-50 text-emerald-950 hover:bg-emerald-100",
    confetti: ["#047857", "#6ee7b7", "#065f46", "#d4af37", "#ffffff", "#a7f3d0"],
    filePrefix: "certificat-stage-5",
  },
};

function drawDiploma(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  playerName: string,
  template: (typeof TEMPLATES)[DiplomaTemplate],
) {
  const width = image.naturalWidth || 1024;
  const height = image.naturalHeight || 688;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.drawImage(image, 0, 0, width, height);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  let fontSize = Math.round(width * 0.023);
  ctx.font = `italic 700 ${fontSize}px "Palatino Linotype", Palatino, "Times New Roman", serif`;
  const maxWidth = width * template.nameMaxWidth;
  while (fontSize > 16 && ctx.measureText(playerName).width > maxWidth) {
    fontSize -= 1;
    ctx.font = `italic 700 ${fontSize}px "Palatino Linotype", Palatino, "Times New Roman", serif`;
  }

  const x = width * template.nameX;
  const y = height * template.nameY;
  const textWidth = Math.min(ctx.measureText(playerName).width, maxWidth);
  ctx.fillStyle = template.backdrop;
  ctx.fillRect(x - 4, y - fontSize * 0.58, textWidth + 10, fontSize * 1.12);
  ctx.fillStyle = "#163a72";
  ctx.fillText(playerName, x, y, maxWidth);
}

function slugifyName(value: string) {
  return (
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "joueur"
  );
}

function ConfettiBurst({ colors }: { colors: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const pieces = Array.from({ length: 140 }, () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.4,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      vx: -1.4 + Math.random() * 2.8,
      vy: 2.4 + Math.random() * 3.2,
      rot: Math.random() * Math.PI,
      vr: -0.12 + Math.random() * 0.24,
      color: colors[Math.floor(Math.random() * colors.length)] ?? "#d4af37",
    }));

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      for (const piece of pieces) {
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rot += piece.vr;
        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rot);
        ctx.fillStyle = piece.color;
        ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
        ctx.restore();
      }
      if (frame < 220) {
        raf = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [colors]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

export function StageDiploma({
  playerName,
  downloadLabel,
  templateId = "stage-1",
}: {
  playerName: string;
  downloadLabel: string;
  templateId?: DiplomaTemplate;
}) {
  const template = TEMPLATES[templateId];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const image = new Image();
    image.src = template.src;
    const paint = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      drawDiploma(canvas, image, playerName, template);
      setReady(true);
    };
    if (image.complete) {
      paint();
      return;
    }
    image.addEventListener("load", paint);
    return () => image.removeEventListener("load", paint);
  }, [playerName, template]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${template.filePrefix}-${slugifyName(playerName)}.jpg`;
        link.click();
        URL.revokeObjectURL(url);
      },
      "image/jpeg",
      0.94,
    );
  };

  return (
    <div className="w-full">
      <ConfettiBurst colors={template.confetti} />
      <div
        className={`overflow-hidden rounded-md shadow-[0_18px_40px_-24px_rgba(80,50,10,0.55)] ring-2 ${template.ring}`}
        style={{ aspectRatio: template.aspect, backgroundColor: template.canvasBg }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Certificat de félicitations décerné à ${playerName}`}
          className={`block h-auto w-full ${ready ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <button
        type="button"
        onClick={download}
        disabled={!ready}
        className={`mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg border px-4 text-sm font-semibold disabled:opacity-60 sm:w-auto sm:min-w-52 ${template.button}`}
      >
        {downloadLabel}
      </button>
    </div>
  );
}
