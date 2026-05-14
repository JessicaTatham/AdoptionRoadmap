"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { SECTIONS } from "@/lib/profile-book-sections";
import type { UploadedPhoto } from "@/lib/profile-book-types";
import { LetterAssistant } from "@/components/LetterAssistant";

// ─── Layout types ─────────────────────────────────────────────────────────────

export type LayoutId =
  | "photo-top"
  | "text-top"
  | "photo-left"
  | "photo-right"
  | "grid"
  | "full-photo";

type LayoutMeta = { id: LayoutId; label: string; maxPhotos: number; description: string };

export const LAYOUTS: LayoutMeta[] = [
  { id: "photo-top",   label: "Photos above", maxPhotos: 3, description: "Photos at the top, text below" },
  { id: "text-top",    label: "Text above",   maxPhotos: 3, description: "Text first, photos below" },
  { id: "photo-left",  label: "Photos left",  maxPhotos: 3, description: "Photos column on the left" },
  { id: "photo-right", label: "Photos right", maxPhotos: 3, description: "Photos column on the right" },
  { id: "grid",        label: "Photo grid",   maxPhotos: 6, description: "Up to 6 photos in a grid" },
  { id: "full-photo",  label: "Full page",    maxPhotos: 1, description: "One large photo with text overlay" },
];

const DEFAULT_LAYOUTS: LayoutId[] = [
  "photo-left", "photo-right", "photo-top",
  "grid", "grid", "full-photo",
  "photo-top", "grid", "text-top", "full-photo",
];

type SectionData = {
  name: string;
  text: string;
  photos: UploadedPhoto[];
  captions: string[];
  layout: LayoutId;
};

// ─── Themes ───────────────────────────────────────────────────────────────────

type RGB = [number, number, number];
type FontName = "times" | "helvetica";

export type BookTheme = {
  id: string; name: string; description: string;
  bg: RGB; coverBg: RGB; accent: RGB; text: RGB; subtext: RGB;
  headingFont: FontName; bodyFont: FontName;
  swatch: string; accentSwatch: string;
};

export const THEMES: BookTheme[] = [
  { id: "warm",    name: "Warm",    description: "Cream pages, terracotta accents, serif headings", bg: [252,248,243], coverBg: [30,28,26],   accent: [185,100,75], text: [30,28,26],  subtext: [120,110,100], headingFont: "times",     bodyFont: "helvetica", swatch: "bg-[#fcf8f3]", accentSwatch: "bg-[#b96448]" },
  { id: "modern",  name: "Modern",  description: "Clean white, teal accents, all sans-serif",      bg: [255,255,255], coverBg: [25,100,110],  accent: [35,130,140], text: [20,20,20],  subtext: [110,110,110], headingFont: "helvetica", bodyFont: "helvetica", swatch: "bg-white",     accentSwatch: "bg-[#23828c]" },
  { id: "classic", name: "Classic", description: "White pages, navy accents, serif throughout",    bg: [255,255,255], coverBg: [20,40,90],    accent: [20,40,90],   text: [20,20,20],  subtext: [100,100,120], headingFont: "times",     bodyFont: "times",     swatch: "bg-white",     accentSwatch: "bg-[#14285a]" },
  { id: "blush",   name: "Blush",   description: "Soft pink pages, rose accents, elegant serif",  bg: [252,242,244], coverBg: [90,30,50],    accent: [175,70,95],  text: [40,20,25],  subtext: [140,100,110], headingFont: "times",     bodyFont: "helvetica", swatch: "bg-[#fcf2f4]", accentSwatch: "bg-[#af465f]" },
  { id: "forest",  name: "Forest",  description: "Sage tones, forest green accents, warm serif",  bg: [243,248,243], coverBg: [30,60,35],    accent: [55,115,65],  text: [25,35,25],  subtext: [90,115,90],   headingFont: "times",     bodyFont: "helvetica", swatch: "bg-[#f3f8f3]", accentSwatch: "bg-[#377341]" },
];

// ─── Constants ────────────────────────────────────────────────────────────────

const STORAGE_KEY = "profile-book-draft-v1";

// ─── Word count helper ────────────────────────────────────────────────────────

function wordCount(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function WordCount({ text, range }: { text: string; range?: [number, number] }) {
  if (!range) return null;
  const count = wordCount(text);
  const [min, max] = range;
  const status = count === 0 ? "empty" : count < min ? "short" : count > max ? "long" : "good";
  return (
    <p className={`mt-1 text-right text-xs tabular-nums ${
      status === "good"  ? "text-teal-600" :
      status === "short" ? "text-amber-500" :
      status === "long"  ? "text-amber-500" :
      "text-warm-300"
    }`}>
      {count} {status === "good" ? "✓" : ""} / {min.toLocaleString()}–{max.toLocaleString()} words
    </p>
  );
}

// ─── Completeness bar ─────────────────────────────────────────────────────────

function CompletenessBar({ sections }: { sections: Record<string, SectionData> }) {
  const total = SECTIONS.filter(s => !s.optional).length;
  const done  = SECTIONS.filter(s => !s.optional && (sections[s.id]?.text?.trim() || sections[s.id]?.photos?.length > 0)).length;

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        {SECTIONS.map((s) => {
          const sd = sections[s.id];
          const hasText   = !!sd?.text?.trim();
          const hasPhotos = (sd?.photos?.length ?? 0) > 0;
          const full = hasText && hasPhotos;
          const partial = hasText || hasPhotos;
          return (
            <div
              key={s.id}
              title={`${sd?.name ?? s.title}: ${full ? "complete" : partial ? "in progress" : "empty"}`}
              className={`h-2 rounded-full transition-colors ${s.optional ? "w-1.5" : "w-2"} ${
                full    ? "bg-teal-500" :
                partial ? "bg-amber-400" :
                s.optional ? "bg-stone-200" : "bg-stone-300"
              }`}
            />
          );
        })}
      </div>
      <p className="text-xs text-warm-500">{done} / {total} sections complete</p>
    </div>
  );
}

// ─── Live page preview ────────────────────────────────────────────────────────

function SectionPreview({ layout, photos, text, accent }: {
  layout: LayoutId;
  photos: UploadedPhoto[];
  text: string;
  accent: string; // CSS hex color for the accent
}) {
  const hasPhotos = photos.length > 0;
  const hasText   = !!text.trim();
  const thumb     = (i: number) => photos[i]?.thumbnail;

  const PhotoBox = ({ src, cls = "" }: { src?: string; cls?: string }) => (
    <div
      className={`rounded ${cls}`}
      style={{
        backgroundImage: src ? `url(${src})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: src ? undefined : "#e5e0da",
      }}
    />
  );

  const TextLines = ({ cls = "" }: { cls?: string }) => (
    <div className={`space-y-0.5 ${cls}`}>
      {[1, 0.8, 0.7, 0.9, 0.6].map((w, i) => (
        <div key={i} className="h-1 rounded-full bg-stone-300" style={{ width: `${w * 100}%` }} />
      ))}
    </div>
  );

  const Preview = () => {
    if (layout === "full-photo") return (
      <div className="relative h-full w-full overflow-hidden rounded">
        <PhotoBox src={thumb(0)} cls="absolute inset-0" />
        <div className="absolute bottom-0 left-0 right-0 h-1/4 rounded-b" style={{ background: `rgba(30,28,26,0.7)` }}>
          <div className="mx-1 mt-1 h-1 rounded bg-white/60" />
        </div>
      </div>
    );

    if (layout === "grid") return (
      <div className="flex h-full flex-col gap-0.5">
        <div className="h-1.5 rounded" style={{ background: accent }} />
        <div className="h-1 w-2/3 rounded bg-stone-400" />
        <div className="mt-0.5 grid flex-1 grid-cols-2 gap-0.5">
          {[0,1,2,3].map(i => <PhotoBox key={i} src={thumb(i)} cls="h-full" />)}
        </div>
      </div>
    );

    if (layout === "photo-left") return (
      <div className="flex h-full gap-1">
        <PhotoBox src={thumb(0)} cls="w-2/5 shrink-0" />
        <div className="flex flex-1 flex-col justify-center gap-0.5 pt-1">
          <div className="h-1 w-full rounded" style={{ background: accent }} />
          <TextLines />
        </div>
      </div>
    );

    if (layout === "photo-right") return (
      <div className="flex h-full gap-1">
        <div className="flex flex-1 flex-col justify-center gap-0.5 pt-1">
          <div className="h-1 w-full rounded" style={{ background: accent }} />
          <TextLines />
        </div>
        <PhotoBox src={thumb(0)} cls="w-2/5 shrink-0" />
      </div>
    );

    if (layout === "text-top") return (
      <div className="flex h-full flex-col gap-1">
        <div className="h-1" style={{ background: accent }} />
        <TextLines cls="flex-1" />
        <PhotoBox src={thumb(0)} cls="h-2/5 w-full" />
      </div>
    );

    // photo-top (default)
    return (
      <div className="flex h-full flex-col gap-1">
        <PhotoBox src={thumb(0)} cls="h-2/5 w-full" />
        <div className="h-1 w-full rounded" style={{ background: accent }} />
        <TextLines cls="flex-1" />
      </div>
    );
  };

  return (
    <div
      className={`h-28 w-20 shrink-0 rounded-lg border border-stone-200 bg-[#fcf8f3] p-1.5 shadow-sm transition-opacity ${
        !hasPhotos && !hasText ? "opacity-30" : "opacity-100"
      }`}
      title="Page preview"
    >
      <Preview />
    </div>
  );
}

// ─── Image utilities ──────────────────────────────────────────────────────────

async function processImageFile(file: File): Promise<UploadedPhoto> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const dataUrl = e.target!.result as string;
      const image = new Image();
      image.onload = () => {
        const aspectRatio = image.width / image.height;
        const maxSize = 512;
        const ratio = Math.min(maxSize / image.width, maxSize / image.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * ratio);
        canvas.height = Math.round(image.height * ratio);
        canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve({
          dataUrl,
          thumbnail: canvas.toDataURL("image/jpeg", 0.75),
          name: file.name,
          aspectRatio,
        });
      };
      image.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

// ─── PDF generation ──────────────────────────────────────────────────────────

async function generatePDF(
  coverName: string,
  tagline: string,
  coverPhoto: UploadedPhoto | null,
  sections: Record<string, SectionData>,
  theme: BookTheme,
  orientation: "portrait" | "landscape"
) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation, unit: "mm", format: "letter" });

  const W = orientation === "landscape" ? 279.4 : 215.9;
  const H = orientation === "landscape" ? 215.9 : 279.4;
  const M = 16;
  const IW = W - M * 2;

  const { bg: BG, coverBg: CBG, accent: ACC, text: TXT, subtext: SUB,
          headingFont: HF, bodyFont: BF } = theme;

  function fillBg(c: RGB = BG) {
    doc.setFillColor(...c);
    doc.rect(0, 0, W, H, "F");
  }

  // Draw image preserving aspect ratio within a box (letterbox / contain)
  function imgContain(photo: UploadedPhoto, x: number, y: number, boxW: number, boxH: number) {
    const ar = photo.aspectRatio || boxW / boxH;
    const boxAr = boxW / boxH;
    let dw: number, dh: number, dx: number, dy: number;
    if (ar >= boxAr) {
      dw = boxW; dh = boxW / ar;
      dx = x;    dy = y + (boxH - dh) / 2;
    } else {
      dh = boxH; dw = boxH * ar;
      dx = x + (boxW - dw) / 2; dy = y;
    }
    try {
      const fmt = photo.dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
      doc.addImage(photo.dataUrl, fmt, dx, dy, dw, dh, undefined, "FAST");
    } catch { /* skip bad image */ }
  }

  function caption(text: string, cx: number, cy: number, maxW: number) {
    if (!text) return;
    doc.setFontSize(7); doc.setFont(BF, "italic");
    doc.setTextColor(...SUB);
    doc.text(text, cx, cy, { align: "center", maxWidth: maxW });
  }

  function titleAndRule(title: string, x: number, y: number, maxW: number): number {
    doc.setTextColor(...TXT); doc.setFontSize(20); doc.setFont(HF, "bold");
    const lines = doc.splitTextToSize(title, maxW);
    doc.text(lines, x, y);
    const bottom = y + lines.length * 9 + 2;
    doc.setDrawColor(...ACC); doc.setLineWidth(0.5);
    doc.line(x, bottom, x + 35, bottom);
    return bottom + 6;
  }

  function bodyText(text: string, x: number, y: number, maxW: number, availH: number): string[] {
    if (!text) return [];
    doc.setFontSize(10); doc.setFont(BF, "normal"); doc.setTextColor(...TXT);
    const all = doc.splitTextToSize(text.trim(), maxW);
    const visible = all.slice(0, Math.floor(availH / 4.8));
    if (visible.length) doc.text(visible, x, y);
    return all.slice(visible.length); // remainder for overflow page
  }

  function addOverflowPage(remainder: string[]) {
    if (!remainder.length) return;
    doc.addPage(); fillBg();
    doc.setFillColor(...ACC); doc.rect(0, 0, 4, H, "F");
    doc.setFontSize(10); doc.setFont(BF, "normal"); doc.setTextColor(...TXT);
    doc.text(remainder, M + 4, M + 6);
  }

  // ── Cover ────────────────────────────────────────────────────────────────────

  if (orientation === "portrait") {
    fillBg(CBG);
    if (coverPhoto) {
      imgContain(coverPhoto, 0, 0, W, H * 0.65);
      doc.setFillColor(...CBG); doc.setGState(doc.GState({ opacity: 0.4 }));
      doc.rect(0, 0, W, H * 0.65, "F"); doc.setGState(doc.GState({ opacity: 1 }));
    }
    doc.setFillColor(...CBG); doc.rect(0, H * 0.65, W, H * 0.35, "F");
    doc.setTextColor(252, 248, 243); doc.setFontSize(30); doc.setFont(HF, "bold");
    const nl = doc.splitTextToSize(coverName || "Our Family", IW);
    doc.text(nl, W / 2, H * 0.72, { align: "center" });
    if (tagline) {
      doc.setFontSize(11); doc.setFont(BF, "italic"); doc.setTextColor(210, 200, 195);
      doc.text(tagline, W / 2, H * 0.72 + nl.length * 11 + 5, { align: "center" });
    }
  } else {
    const pW = W * 0.6;
    fillBg(CBG);
    if (coverPhoto) imgContain(coverPhoto, 0, 0, pW, H);
    doc.setFillColor(...CBG); doc.rect(pW, 0, W - pW, H, "F");
    doc.setFillColor(...ACC); doc.rect(pW, 0, 3, H, "F");
    const cx = pW + 3 + (W - pW - 3) / 2;
    doc.setTextColor(252, 248, 243); doc.setFontSize(24); doc.setFont(HF, "bold");
    const nl = doc.splitTextToSize(coverName || "Our Family", W - pW - M);
    doc.text(nl, cx, H * 0.42, { align: "center" });
    if (tagline) {
      doc.setFontSize(10); doc.setFont(BF, "italic"); doc.setTextColor(210, 200, 195);
      doc.text(tagline, cx, H * 0.42 + nl.length * 10 + 5, { align: "center" });
    }
  }

  // ── Section pages ─────────────────────────────────────────────────────────

  for (const section of SECTIONS) {
    const sd = sections[section.id];
    const name = sd?.name || section.title;
    const text = sd?.text ?? "";
    const photos = sd?.photos ?? [];
    const captions = sd?.captions ?? [];
    const layout = sd?.layout ?? "photo-top";

    // Skip sections with no content
    if (!text.trim() && photos.length === 0) continue;

    const meta = LAYOUTS.find((l) => l.id === layout)!;
    const mainPhotos = photos.slice(0, meta.maxPhotos);
    const extraPhotos = photos.slice(meta.maxPhotos);

    doc.addPage(); fillBg();

    if (layout === "full-photo") {
      if (mainPhotos[0]) imgContain(mainPhotos[0], 0, 0, W, H);
      doc.setFillColor(...CBG); doc.setGState(doc.GState({ opacity: 0.72 }));
      doc.rect(0, H * 0.65, W, H * 0.35, "F"); doc.setGState(doc.GState({ opacity: 1 }));
      doc.setTextColor(252, 248, 243); doc.setFontSize(18); doc.setFont(HF, "bold");
      doc.text(name, W / 2, H * 0.70, { align: "center" });
      if (text) {
        doc.setFontSize(9); doc.setFont(BF, "normal");
        const lines = doc.splitTextToSize(text.trim(), IW);
        doc.text(lines.slice(0, 5), W / 2, H * 0.76, { align: "center", maxWidth: IW });
      }

    } else if (layout === "grid") {
      doc.setFillColor(...ACC); doc.rect(0, 0, W, 5, "F");
      let y = M + 4;
      y = titleAndRule(name, M, y, IW);
      if (text) {
        doc.setFontSize(9.5); doc.setFont(BF, "normal"); doc.setTextColor(...TXT);
        const tlines = doc.splitTextToSize(text.trim(), IW);
        doc.text(tlines.slice(0, 3), M, y);
        y += Math.min(tlines.length, 3) * 4.5 + 4;
      }
      if (mainPhotos.length > 0) {
        const cols = mainPhotos.length <= 2 ? mainPhotos.length : 2;
        const rows = Math.ceil(mainPhotos.length / cols);
        const gW = (IW - (cols - 1) * 3) / cols;
        const availH = H - y - M - 4;
        const gH = Math.min(availH / rows - 6, 68);
        mainPhotos.forEach((photo, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const px = M + col * (gW + 3);
          const py = y + row * (gH + 8);
          imgContain(photo, px, py, gW, gH);
          caption(captions[i] ?? "", px + gW / 2, py + gH + 4, gW);
        });
      }

    } else if (layout === "photo-left" || layout === "photo-right") {
      doc.setFillColor(...ACC); doc.rect(0, 0, W, 5, "F");
      const GAP = 6;
      const PHOTO_W = IW * 0.44;
      const TEXT_W = IW - PHOTO_W - GAP;
      const PHOTO_X = layout === "photo-left" ? M : M + TEXT_W + GAP;
      const TEXT_X  = layout === "photo-left" ? M + PHOTO_W + GAP : M;
      const TOP = M + 6;

      let ty = titleAndRule(name, TEXT_X, TOP, TEXT_W);
      const textH = H - ty - M;
      const overflow = bodyText(text, TEXT_X, ty, TEXT_W, textH);

      if (mainPhotos.length > 0) {
        const colH = H - TOP - M;
        const count = Math.min(mainPhotos.length, 3);
        const ph = count === 1 ? colH : (colH - (count - 1) * 5) / count;
        mainPhotos.slice(0, count).forEach((photo, i) => {
          const py = TOP + i * (ph + 5);
          imgContain(photo, PHOTO_X, py, PHOTO_W, ph);
          caption(captions[i] ?? "", PHOTO_X + PHOTO_W / 2, py + ph + 4, PHOTO_W);
        });
      }
      addOverflowPage(overflow);

    } else {
      // photo-top or text-top
      doc.setFillColor(...ACC); doc.rect(0, 0, 4, H, "F");
      let y = M;

      if (layout === "text-top") {
        y = titleAndRule(name, M + 4, y, IW);
        const photoAreaH = mainPhotos.length > 0 ? 72 : 0;
        const textH = H - y - photoAreaH - M - 8;
        const overflow = bodyText(text, M + 4, y, IW - 4, textH);
        y += Math.floor(textH / 4.8) * 4.8 + 6;
        if (mainPhotos.length > 0) {
          const count = Math.min(mainPhotos.length, 3);
          const pw = (IW - (count - 1) * 3) / count;
          mainPhotos.slice(0, count).forEach((photo, i) => {
            const px = M + 4 + i * (pw + 3);
            imgContain(photo, px, y, pw, 68);
            caption(captions[i] ?? "", px + pw / 2, y + 68 + 4, pw);
          });
        }
        addOverflowPage(overflow);

      } else {
        // photo-top
        if (mainPhotos.length > 0) {
          const count = Math.min(mainPhotos.length, 3);
          const pw = (IW - (count - 1) * 3) / count;
          const ph = count === 1 ? 88 : 68;
          mainPhotos.slice(0, count).forEach((photo, i) => {
            const px = M + 4 + i * (pw + 3);
            imgContain(photo, px, y, pw, ph);
            caption(captions[i] ?? "", px + pw / 2, y + ph + 4, pw);
          });
          y += ph + (captions[0] ? 10 : 6);
        }
        y = titleAndRule(name, M + 4, y, IW);
        const overflow = bodyText(text, M + 4, y, IW - 4, H - y - M);
        addOverflowPage(overflow);
      }
    }

    // Extra photos that exceeded the layout max
    if (extraPhotos.length > 0) {
      doc.addPage(); fillBg();
      doc.setFillColor(...ACC); doc.rect(0, 0, W, 5, "F");
      const cols = extraPhotos.length === 1 ? 1 : 2;
      const gW = (IW - (cols - 1) * 3) / cols;
      const gH = 80;
      extraPhotos.forEach((photo, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        imgContain(photo, M + col * (gW + 3), M + 6 + row * (gH + 8), gW, gH);
        caption(captions[meta.maxPhotos + i] ?? "", M + col * (gW + 3) + gW / 2, M + 6 + row * (gH + 8) + gH + 4, gW);
      });
    }
  }

  doc.save(`${(coverName || "profile-book").replace(/\s+/g, "-").toLowerCase()}-profile-book.pdf`);
}

// ─── Section photo uploader ───────────────────────────────────────────────────

function SectionPhotoUploader({ photos, captions, maxPhotos, onAdd, onRemove, onCaption }: {
  photos: UploadedPhoto[];
  captions: string[];
  maxPhotos: number;
  onAdd: (p: UploadedPhoto[]) => void;
  onRemove: (i: number) => void;
  onCaption: (i: number, v: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const process = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const result: UploadedPhoto[] = [];
    for (const file of arr) result.push(await processImageFile(file));
    onAdd(result);
  }, [onAdd]);

  const atMax = photos.length >= maxPhotos;

  return (
    <div className="mt-3 space-y-2">
      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {photos.map((p, i) => (
            <div key={i} className="group relative">
              <img src={p.thumbnail} alt={p.name} className="h-16 w-24 rounded object-cover" />
              <button onClick={() => onRemove(i)}
                className="absolute right-0.5 top-0.5 hidden h-4 w-4 items-center justify-center rounded-full bg-ink/80 text-cream-50 group-hover:flex text-[10px]">
                ✕
              </button>
              <input type="text" value={captions[i] ?? ""} onChange={(e) => onCaption(i, e.target.value)}
                placeholder="Caption…"
                className="mt-1 w-24 rounded border border-stone-300 px-1 py-0.5 text-xs text-ink placeholder:text-warm-300 focus:border-ink focus:outline-none" />
            </div>
          ))}
        </div>
      )}
      <div
        onDrop={(e) => { e.preventDefault(); setDrag(false); process(e.dataTransfer.files); }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onClick={() => !atMax && ref.current?.click()}
        className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed px-3 py-2 text-xs transition ${
          atMax ? "cursor-default border-stone-200 text-warm-300" :
          drag  ? "border-terracotta-500 bg-terracotta-50 text-terracotta-700" :
                  "border-stone-300 text-warm-400 hover:border-ink hover:text-ink"
        }`}
      >
        <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {atMax
          ? `Max ${maxPhotos} for this layout — extras go to a second page`
          : photos.length === 0
            ? `Add photos (up to ${maxPhotos} for this layout)`
            : `Add more · ${photos.length} / ${maxPhotos}`}
        <input ref={ref} type="file" multiple accept="image/*" className="hidden"
          onChange={(e) => e.target.files && process(e.target.files)} />
      </div>
    </div>
  );
}

// ─── Layout icon ──────────────────────────────────────────────────────────────

function LayoutIcon({ id }: { id: LayoutId }) {
  const s = 14;
  const shapes: Record<LayoutId, React.ReactNode> = {
    "photo-top":   <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="14" height="7" rx="1" fill="currentColor" opacity="0.55"/><rect x="1" y="10" width="14" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="1" y="13" width="9" height="2" rx="1" fill="currentColor" opacity="0.25"/></svg>,
    "text-top":    <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="14" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="1" y="5" width="14" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="1" y="9" width="14" height="6" rx="1" fill="currentColor" opacity="0.55"/></svg>,
    "photo-left":  <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="14" rx="1" fill="currentColor" opacity="0.55"/><rect x="9" y="1" width="6" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="9" y="5" width="6" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="9" y="9" width="4" height="2" rx="1" fill="currentColor" opacity="0.25"/></svg>,
    "photo-right": <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="1" y="5" width="6" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="1" y="9" width="4" height="2" rx="1" fill="currentColor" opacity="0.25"/><rect x="9" y="1" width="6" height="14" rx="1" fill="currentColor" opacity="0.55"/></svg>,
    "grid":        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor" opacity="0.55"/><rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor" opacity="0.55"/><rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.55"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.55"/></svg>,
    "full-photo":  <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="14" height="14" rx="1" fill="currentColor" opacity="0.4"/><rect x="1" y="11" width="14" height="4" rx="1" fill="currentColor" opacity="0.65"/></svg>,
  };
  return <>{shapes[id]}</>;
}

// ─── Theme picker ─────────────────────────────────────────────────────────────

function ThemePicker({ selected, onChange, compact = false }: {
  selected: BookTheme; onChange: (t: BookTheme) => void; compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-warm-500">Style:</span>
        {THEMES.map((t) => (
          <button key={t.id} title={t.description} onClick={() => onChange(t)}
            className={`flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs transition ${selected.id === t.id ? "border-ink bg-ink text-cream-50" : "border-stone-300 text-warm-600 hover:border-ink"}`}>
            <span className="flex gap-0.5">
              <span className={`h-3 w-3 rounded-full border border-stone-200 ${t.swatch}`} />
              <span className={`h-3 w-3 rounded-full ${t.accentSwatch}`} />
            </span>
            {t.name}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {THEMES.map((t) => (
        <button key={t.id} onClick={() => onChange(t)}
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition ${selected.id === t.id ? "border-ink bg-ink text-cream-50" : "border-stone-400/60 hover:border-ink"}`}>
          <span className="flex gap-0.5">
            <span className={`h-4 w-4 rounded-full border border-stone-300 ${t.swatch}`} />
            <span className={`h-4 w-4 rounded-full ${t.accentSwatch}`} />
          </span>
          <span className={`text-sm font-medium ${selected.id === t.id ? "text-cream-50" : "text-ink"}`}>{t.name}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

function initSections(): Record<string, SectionData> {
  return Object.fromEntries(
    SECTIONS.map((s, i) => [s.id, {
      name: s.title,
      text: "",
      photos: [],
      captions: [],
      layout: DEFAULT_LAYOUTS[i] ?? "photo-top",
    }])
  );
}

export function ProfileBookBuilder() {
  const [coverName, setCoverName] = useState("");
  const [tagline, setTagline] = useState("");
  const [theme, setTheme] = useState<BookTheme>(THEMES[0]);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [coverPhoto, setCoverPhoto] = useState<UploadedPhoto | null>(null);
  const [sections, setSections] = useState<Record<string, SectionData>>(initSections);
  const [editingName, setEditingName] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLetterAssistant, setShowLetterAssistant] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // ── Autosave to localStorage (text + settings only — photos too large) ────────
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const d = JSON.parse(saved);
        if (d.coverName) setCoverName(d.coverName);
        if (d.tagline) setTagline(d.tagline);
        if (d.theme) setTheme(THEMES.find(t => t.id === d.theme) ?? THEMES[0]);
        if (d.orientation) setOrientation(d.orientation);
        if (d.sections) {
          setSections(prev => {
            const restored = { ...prev };
            for (const id of Object.keys(d.sections)) {
              if (restored[id]) {
                restored[id] = {
                  ...restored[id],
                  name: d.sections[id].name ?? restored[id].name,
                  text: d.sections[id].text ?? "",
                  layout: d.sections[id].layout ?? restored[id].layout,
                };
              }
            }
            return restored;
          });
        }
        setDraftRestored(true);
      }
    } catch { /* ignore */ }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          coverName, tagline, theme: theme.id, orientation,
          sections: Object.fromEntries(
            Object.entries(sections).map(([id, s]) => [id, { name: s.name, text: s.text, layout: s.layout }])
          ),
        }));
      } catch { /* ignore */ }
    }, 800);
    return () => clearTimeout(t);
  }, [coverName, tagline, theme, orientation, sections]);

  function clearDraft() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setCoverName(""); setTagline(""); setTheme(THEMES[0]);
    setOrientation("portrait"); setCoverPhoto(null);
    setSections(initSections()); setDraftRestored(false);
  }

  async function handleCoverPhoto(files: FileList | null) {
    if (!files?.[0]) return;
    const photo = await processImageFile(files[0]);
    setCoverPhoto(photo);
  }

  function updateSection(id: string, patch: Partial<SectionData>) {
    setSections((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  }

  function addPhotos(id: string, newPhotos: UploadedPhoto[]) {
    setSections((prev) => {
      const cur = prev[id];
      return { ...prev, [id]: {
        ...cur,
        photos: [...cur.photos, ...newPhotos],
        captions: [...cur.captions, ...newPhotos.map(() => "")],
      }};
    });
  }

  function removePhoto(id: string, index: number) {
    setSections((prev) => {
      const cur = prev[id];
      return { ...prev, [id]: {
        ...cur,
        photos: cur.photos.filter((_, i) => i !== index),
        captions: cur.captions.filter((_, i) => i !== index),
      }};
    });
  }

  function updateCaption(id: string, index: number, value: string) {
    setSections((prev) => {
      const caps = [...prev[id].captions];
      caps[index] = value;
      return { ...prev, [id]: { ...prev[id], captions: caps } };
    });
  }

  async function handleDownload() {
    setDownloading(true); setError(null);
    try {
      await generatePDF(coverName, tagline, coverPhoto, sections, theme, orientation);
      setDownloaded(true);
    } catch (err) {
      console.error(err);
      setError("PDF generation failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  const totalPhotos = (coverPhoto ? 1 : 0) +
    Object.values(sections).reduce((n, s) => n + s.photos.length, 0);
  const filled = Object.values(sections).filter((s) => s.text.trim() || s.photos.length > 0).length;

  return (
    <div className="px-6 py-10">
      {showLetterAssistant && (
        <LetterAssistant
          name={coverName}
          familyStructure={sections["letter"]?.photos?.length === 0 ? "single" : "single"}
          onAccept={(letter) => updateSection("letter", { text: letter })}
          onClose={() => setShowLetterAssistant(false)}
        />
      )}

      <div className="mx-auto max-w-4xl">

        {/* ── Draft restored notice ── */}
        {draftRestored && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-4 py-3">
            <p className="text-sm text-teal-800">Draft restored. Photos need to be re-uploaded.</p>
            <button onClick={clearDraft} className="text-xs font-medium text-teal-600 hover:text-teal-800">Clear draft</button>
          </div>
        )}

        {/* ── Setup card ── */}
        <div className="rounded-xl border border-stone-400/40 bg-cream-50 p-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1 space-y-3">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-warm-500">Name on cover</label>
                <p className="mt-0.5 text-xs text-warm-400">Your name, a family name, or both</p>
                <input type="text" value={coverName} onChange={(e) => setCoverName(e.target.value)}
                  placeholder="Jess · The Smiths · Jess & Marco"
                  className="mt-2 w-full rounded-lg border border-stone-400/60 px-3 py-2 text-sm text-ink placeholder:text-warm-300 focus:border-ink focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-warm-500">
                  Tagline <span className="font-normal text-warm-300">(optional)</span>
                </label>
                <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)}
                  placeholder="Making a home for love"
                  className="mt-1.5 w-full rounded-lg border border-stone-400/60 px-3 py-2 text-sm text-ink placeholder:text-warm-300 focus:border-ink focus:outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wide text-warm-500">Cover photo</label>
              <p className="mt-0.5 text-xs text-warm-400">Best portrait — no hats or sunglasses</p>
              <div className="mt-2 flex items-center gap-3">
                {coverPhoto ? (
                  <div className="group relative">
                    <img src={coverPhoto.thumbnail} alt="Cover" className="h-14 w-20 rounded object-cover" />
                    <button onClick={() => setCoverPhoto(null)}
                      className="absolute right-0.5 top-0.5 hidden h-4 w-4 items-center justify-center rounded-full bg-ink/80 text-cream-50 group-hover:flex text-[10px]">✕</button>
                  </div>
                ) : (
                  <button onClick={() => coverInputRef.current?.click()}
                    className="flex h-14 w-20 flex-col items-center justify-center rounded border-2 border-dashed border-stone-300 text-warm-400 hover:border-ink hover:text-ink">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="mt-0.5 text-[10px]">Add</span>
                  </button>
                )}
                <input ref={coverInputRef} type="file" accept="image/*" className="hidden"
                  onChange={(e) => handleCoverPhoto(e.target.files)} />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-warm-500">Style</label>
                <div className="mt-2"><ThemePicker selected={theme} onChange={setTheme} compact /></div>
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wide text-warm-500">Orientation</label>
                <div className="mt-2 flex gap-2">
                  {(["portrait", "landscape"] as const).map((o) => (
                    <button key={o} onClick={() => setOrientation(o)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition ${orientation === o ? "border-ink bg-ink text-cream-50" : "border-stone-300 text-warm-600 hover:border-ink"}`}>
                      <span className={`rounded border ${orientation === o ? "border-cream-300" : "border-stone-400"} ${o === "portrait" ? "h-4 w-3" : "h-3 w-4"}`} />
                      <span className="capitalize">{o}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Completeness ── */}
        <div className="mt-6">
          <CompletenessBar sections={sections} />
        </div>

        {/* ── Sections ── */}
        <div className="mt-4 space-y-4">
          {SECTIONS.map((section, i) => {
            const sd = sections[section.id];
            const meta = LAYOUTS.find((l) => l.id === sd.layout)!;
            const hasContent = sd.text.trim() || sd.photos.length > 0;
            const accentHex = `rgb(${theme.accent.join(",")})`;

            return (
              <div key={section.id}
                className={`rounded-xl border p-5 transition ${hasContent ? "border-stone-400/60 bg-white" : "border-stone-200 bg-cream-50"}`}>

                <div className="flex items-start gap-4">
                  {/* Live preview */}
                  <SectionPreview
                    layout={sd.layout}
                    photos={sd.photos}
                    text={sd.text}
                    accent={accentHex}
                  />

                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                  {/* Editable section name */}
                  <div className="flex min-w-0 flex-1 items-baseline gap-2">
                    <span className="shrink-0 font-serif text-sm text-warm-400">{i + 1}</span>
                    {editingName === section.id ? (
                      <input
                        autoFocus
                        value={sd.name}
                        onChange={(e) => updateSection(section.id, { name: e.target.value })}
                        onBlur={() => setEditingName(null)}
                        onKeyDown={(e) => { if (e.key === "Enter") setEditingName(null); }}
                        className="min-w-0 flex-1 border-b border-ink bg-transparent font-serif text-lg text-ink focus:outline-none"
                      />
                    ) : (
                      <button
                        onClick={() => setEditingName(section.id)}
                        className="group flex min-w-0 items-baseline gap-1.5 text-left"
                        title="Click to rename this section"
                      >
                        <h3 className="font-serif text-lg text-ink underline decoration-stone-300 decoration-dashed underline-offset-4 transition group-hover:decoration-ink">
                          {sd.name}
                        </h3>
                      </button>
                    )}
                    {section.optional && <span className="shrink-0 text-xs text-warm-300">optional</span>}
                  </div>

                  {/* Layout picker */}
                  <div className="flex shrink-0 gap-1">
                    {LAYOUTS.map((l) => (
                      <button key={l.id} title={`${l.label} — ${l.description}`}
                        onClick={() => updateSection(section.id, { layout: l.id })}
                        className={`flex h-7 w-7 items-center justify-center rounded transition ${sd.layout === l.id ? "bg-ink text-cream-50" : "text-warm-400 hover:bg-cream-200 hover:text-ink"}`}>
                        <LayoutIcon id={l.id} />
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-warm-400">{meta.label} · max {meta.maxPhotos} photos per page</p>

                {/* Writing guide */}
                <details>
                  <summary className="cursor-pointer text-xs text-teal-600 hover:text-teal-700">Writing guide</summary>
                  <p className="mt-1.5 text-xs leading-relaxed text-warm-600">{section.prompt}</p>
                  <ul className="mt-2 space-y-1">
                    {section.tips.map((tip) => (
                      <li key={tip} className="flex gap-1.5 text-xs text-warm-400">
                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </details>

                {/* Letter assistant for the letter section */}
                {section.id === "letter" && (
                  <button
                    onClick={() => setShowLetterAssistant(true)}
                    className="flex items-center gap-2 rounded-lg border border-terracotta-200 bg-terracotta-50 px-3 py-2 text-xs font-medium text-terracotta-700 transition hover:border-terracotta-400 hover:bg-terracotta-100"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Generate letter with AI — answer 6 questions, Claude drafts it
                  </button>
                )}

                <textarea
                  value={sd.text}
                  onChange={(e) => updateSection(section.id, { text: e.target.value })}
                  rows={section.id === "letter" ? 8 : 4}
                  placeholder={section.placeholder}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-ink placeholder:text-warm-200 focus:border-ink focus:outline-none"
                />
                <WordCount text={sd.text} range={section.wordRange} />

                <SectionPhotoUploader
                  photos={sd.photos}
                  captions={sd.captions}
                  maxPhotos={meta.maxPhotos}
                  onAdd={(p) => addPhotos(section.id, p)}
                  onRemove={(i) => removePhoto(section.id, i)}
                  onCaption={(i, v) => updateCaption(section.id, i, v)}
                />
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* ── Download bar ── */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-400/40 bg-cream-50 px-6 py-5">
          <div>
            <p className="font-medium text-ink">
              {filled} section{filled !== 1 ? "s" : ""} with content
              {totalPhotos > 0 ? `, ${totalPhotos} photo${totalPhotos !== 1 ? "s" : ""}` : ""}
            </p>
            <p className="mt-0.5 text-sm text-warm-500">{theme.name} theme · {orientation} · runs in your browser</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ThemePicker selected={theme} onChange={setTheme} compact />
            <button onClick={handleDownload} disabled={downloading || (filled === 0 && !coverPhoto)}
              className="rounded-full bg-terracotta-500 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-terracotta-600 disabled:opacity-40">
              {downloading ? "Building PDF…" : "Download PDF"}
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        {/* ── Print-on-demand ── */}
        {downloaded && (
          <div className="mt-4 rounded-xl border border-stone-400/40 bg-cream-50 px-6 py-5">
            <p className="font-medium text-ink">Ready to print?</p>
            <p className="mt-1 text-sm text-warm-600">
              Agencies typically want 10 to 15 physical copies. These services produce high-quality photo books from your PDF.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://www.artifactuprising.com/photo-books" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-stone-400/60 px-4 py-2 text-sm text-ink transition hover:border-ink">
                Artifact Uprising →
              </a>
              <a href="https://www.blurb.com/photo-books" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-stone-400/60 px-4 py-2 text-sm text-ink transition hover:border-ink">
                Blurb →
              </a>
              <a href="https://www.moo.com/us/printed-books" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-stone-400/60 px-4 py-2 text-sm text-ink transition hover:border-ink">
                Moo →
              </a>
            </div>
            <p className="mt-3 text-xs text-warm-400">
              Upload your PDF when prompted. Choose matte or lustre finish. 8.5×11 portrait or 11×8.5 landscape depending on your orientation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
