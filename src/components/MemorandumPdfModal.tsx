import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Layers,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { MEMORANDUM_ARTICLES_PDF, REGISTRATION_INFO } from '../data/siteContent';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface MemorandumPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
  eager?: boolean;
  onVisible?: (pageNumber: number) => void;
  registerRef?: (pageNumber: number, el: HTMLDivElement | null) => void;
}

function MemorandumPageCanvas({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  eager = false,
  onVisible,
  registerRef,
}: MemorandumPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(eager || pageNumber <= 2);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (eager) {
      setShouldRender(true);
    }
  }, [eager]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
            if (entry.intersectionRatio >= 0.3 && onVisible) {
              onVisible(pageNumber);
            }
          }
        }
      },
      {
        rootMargin: '450px 0px',
        threshold: [0.05, 0.3],
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pageNumber, onVisible]);

  useEffect(() => {
    if (!shouldRender || !containerWidth) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function renderPage() {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(250, Math.min(containerWidth - 28, 860));
        const fitScale = availableWidth / baseViewport.width;
        const displayScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: displayScale });

        const canvas = canvasRef.current;
        if (!canvas) return;

        // Cap DPR at 2 for crisp URSB certification stamps without excessive mobile canvas memory
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);

        const task = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        renderTask = task;
        await task.promise;

        if (!cancelled) {
          setRendered(true);
        }
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          // Transient render cancellation ignored
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // Ignore cancel errors
        }
      }
    };
  }, [pdfDoc, pageNumber, containerWidth, zoom, shouldRender]);

  const placeholderWidth = Math.floor(Math.max(250, Math.min(containerWidth - 28, 860)) * zoom);
  const placeholderHeight = Math.floor(placeholderWidth * 1.414);

  return (
    <div
      ref={(node) => {
        wrapperRef.current = node;
        if (registerRef) registerRef(pageNumber, node);
      }}
      className="flex flex-col items-center"
    >
      <div className="relative bg-white shadow-[0_6px_28px_rgba(17,17,17,0.14)] border border-black/10 rounded-[4px] overflow-hidden">
        {!rendered && (
          <div
            className="flex items-center justify-center bg-white text-[#666666] text-xs"
            style={{
              width: `${placeholderWidth}px`,
              height: `${placeholderHeight}px`,
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#1A4331]" aria-hidden="true" />
              Loading page {pageNumber}…
            </span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          aria-label={`${MEMORANDUM_ARTICLES_PDF.title} — Page ${pageNumber}`}
          className={rendered ? 'block' : 'hidden'}
        />
      </div>
      <div className="mt-2 text-[11px] font-medium text-[#5A5A5A] tabular-nums">
        Page {pageNumber} of {pdfDoc.numPages}
      </div>
    </div>
  );
}

interface MemorandumPdfModalProps {
  open: boolean;
  onClose: () => void;
}

export function MemorandumPdfModal({ open, onClose }: MemorandumPdfModalProps) {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(MEMORANDUM_ARTICLES_PDF.pageCount);
  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState<number | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [viewMode, setViewMode] = useState<'scroll' | 'single'>('scroll');
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(820);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Lock body scroll and support Escape key while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  // Load the 19-page certified PDF when the modal is opened
  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    setLoadError(false);
    setLoadPercent(null);
    setCurrentPage(1);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({
      url: MEMORANDUM_ARTICLES_PDF.url,
    });

    loadingTask.onProgress = (progress: { loaded: number; total?: number }) => {
      if (!active) return;
      if (progress.total && progress.total > 0) {
        const pct = Math.min(100, Math.round((progress.loaded / progress.total) * 100));
        setLoadPercent(pct);
      }
    };

    loadingTask.promise
      .then((doc) => {
        if (!active) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      active = false;
      setPdfDoc(null);
      loadingTask.destroy().catch(() => {});
    };
  }, [open]);

  // Track responsive viewport width across mobile, tablet, and desktop
  useEffect(() => {
    if (!open) return;
    const el = viewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
      }
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  if (!open) return null;

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(numPages, nextPage));
    setCurrentPage(clamped);

    if (viewMode === 'scroll') {
      const target = pageRefs.current[clamped];
      if (target && viewportRef.current) {
        const top = target.offsetTop - 20;
        viewportRef.current.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    } else if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleZoomIn = () => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  const pageNumbers = Array.from({ length: numPages }, (_, i) => i + 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={MEMORANDUM_ARTICLES_PDF.title}
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-[1040px] h-[94vh] sm:h-[92vh] rounded-[20px] sm:rounded-[24px] bg-white shadow-2xl border border-black/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="shrink-0 bg-white border-b border-[#E5E5E5] px-4 sm:px-6 py-3.5 sm:py-4 flex items-start sm:items-center justify-between gap-3">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#145A40]">
              <FileCheck2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Certified by URSB · {MEMORANDUM_ARTICLES_PDF.certifiedDate} · Reg.{' '}
                {REGISTRATION_INFO.registrationNumber}
              </span>
            </div>
            <h3 className="mt-0.5 font-display text-[17px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#111111] leading-snug truncate">
              {MEMORANDUM_ARTICLES_PDF.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={MEMORANDUM_ARTICLES_PDF.url}
              download={MEMORANDUM_ARTICLES_PDF.downloadFilename}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A4331] px-4 py-2 min-h-[38px] text-[12px] font-semibold text-white hover:bg-[#133325] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111] hover:bg-[#E8E8E8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reader Toolbar */}
        <div className="shrink-0 bg-[#FAFAFA] border-b border-[#E5E5E5] px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* View Mode Toggle */}
          <div
            role="group"
            aria-label="PDF viewer mode"
            className="inline-flex items-center rounded-lg bg-[#EFEFEF] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'scroll'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              All {numPages} Pages
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'single'
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Single Page
            </button>
          </div>

          {/* Page Jump Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous page"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <label htmlFor="memorandum-page-select" className="sr-only">
              Jump to page
            </label>
            <select
              id="memorandum-page-select"
              value={currentPage}
              onChange={(e) => goToPage(Number(e.target.value))}
              className="h-8 sm:h-9 rounded-lg border border-[#E2E2E2] bg-white px-2 text-[11.5px] sm:text-[12px] font-medium text-[#111111] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#111111]/20 cursor-pointer"
            >
              {pageNumbers.map((num) => (
                <option key={num} value={num}>
                  Page {num} of {numPages}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= numPages}
              aria-label="Next page"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 0.7}
              aria-label="Zoom out"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleZoomReset}
              title="Reset zoom to fit width"
              className="h-8 sm:h-9 px-2 rounded-lg border border-[#E2E2E2] bg-white text-[11.5px] sm:text-[12px] font-medium text-[#111111] hover:bg-[#F5F5F5] tabular-nums transition-colors cursor-pointer whitespace-nowrap"
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 1.75}
              aria-label="Zoom in"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable PDF Viewport */}
        <div
          ref={viewportRef}
          className="flex-1 min-h-0 overflow-auto bg-[#E9E7E1] px-3 sm:px-6 py-5 sm:py-7"
        >
          {loading && (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-[#4A4A4A] px-4 text-center">
              <Loader2 className="w-7 h-7 animate-spin text-[#1A4331]" aria-hidden="true" />
              <p className="text-[13.5px] font-medium text-[#111111]">
                Loading certified 19-page Memorandum and Articles of Association…
              </p>
              {loadPercent !== null && (
                <div className="w-full max-w-[260px]">
                  <div className="h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                    <div
                      className="h-full bg-[#1A4331] transition-all duration-200"
                      style={{ width: `${loadPercent}%` }}
                    />
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-[#555555] tabular-nums">
                    {loadPercent}% loaded
                  </div>
                </div>
              )}
            </div>
          )}

          {!loading && loadError && (
            <div className="h-full flex flex-col gap-3">
              <iframe
                src={`${MEMORANDUM_ARTICLES_PDF.url}#view=FitH`}
                title={MEMORANDUM_ARTICLES_PDF.title}
                className="w-full flex-1 min-h-[460px] rounded-lg border border-black/10 bg-white"
              />
              <p className="text-center text-xs text-[#4A4A4A]">
                Having trouble viewing on your device?{' '}
                <a
                  href={MEMORANDUM_ARTICLES_PDF.url}
                  download={MEMORANDUM_ARTICLES_PDF.downloadFilename}
                  className="font-semibold text-[#1A4331] underline underline-offset-4"
                >
                  Download the PDF directly
                </a>
                .
              </p>
            </div>
          )}

          {!loading && !loadError && pdfDoc && (
            <div className="flex flex-col items-center gap-5 sm:gap-7">
              {viewMode === 'scroll' ? (
                pageNumbers.map((pageNum) => (
                  <MemorandumPageCanvas
                    key={pageNum}
                    pdfDoc={pdfDoc}
                    pageNumber={pageNum}
                    containerWidth={containerWidth}
                    zoom={zoom}
                    onVisible={(p) => setCurrentPage(p)}
                    registerRef={(p, el) => {
                      pageRefs.current[p] = el;
                    }}
                  />
                ))
              ) : (
                <MemorandumPageCanvas
                  key={`memo-single-${currentPage}`}
                  pdfDoc={pdfDoc}
                  pageNumber={currentPage}
                  containerWidth={containerWidth}
                  zoom={zoom}
                  eager
                />
              )}
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="shrink-0 bg-white border-t border-[#E5E5E5] px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="text-[11.5px] sm:text-[12px] text-[#555555] text-center sm:text-left">
            {REGISTRATION_INFO.legalName} · {numPages} Complete Pages · Certified by URSB (
            {MEMORANDUM_ARTICLES_PDF.certifiedDate})
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={MEMORANDUM_ARTICLES_PDF.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#111111] hover:underline underline-offset-4"
            >
              Open in New Tab
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <span className="text-[#CCCCCC]" aria-hidden="true">
              ·
            </span>
            <a
              href={MEMORANDUM_ARTICLES_PDF.url}
              download={MEMORANDUM_ARTICLES_PDF.downloadFilename}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1A4331] hover:underline underline-offset-4"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
