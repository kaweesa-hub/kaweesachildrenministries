import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Loader2,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { PROPOSAL_2027_PDF } from '../data/siteContent';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
  eager?: boolean;
  onVisible?: (pageNumber: number) => void;
  registerRef?: (pageNumber: number, el: HTMLDivElement | null) => void;
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  eager = false,
  onVisible,
  registerRef,
}: PdfPageCanvasProps) {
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
            if (entry.intersectionRatio >= 0.35 && onVisible) {
              onVisible(pageNumber);
            }
          }
        }
      },
      {
        rootMargin: '500px 0px',
        threshold: [0.05, 0.35],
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
        // Fit cleanly inside viewer padding with a comfortable desktop max width
        const availableWidth = Math.max(260, Math.min(containerWidth - 32, 860));
        const fitScale = availableWidth / baseViewport.width;
        const displayScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: displayScale });

        const canvas = canvasRef.current;
        if (!canvas) return;

        const outputScale = Math.min(window.devicePixelRatio || 1, 2.25);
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
          // Non-fatal cancellation or transient render retry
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

  return (
    <div
      ref={(node) => {
        wrapperRef.current = node;
        if (registerRef) registerRef(pageNumber, node);
      }}
      className="flex flex-col items-center"
    >
      <div className="relative bg-white shadow-[0_6px_28px_rgba(17,17,17,0.12)] border border-black/10 rounded-[4px] overflow-hidden">
        {!rendered && (
          <div
            className="flex items-center justify-center bg-white text-[#737373] text-xs"
            style={{
              width: `${Math.floor(Math.max(260, Math.min(containerWidth - 32, 860)) * zoom)}px`,
              height: `${Math.floor(Math.max(260, Math.min(containerWidth - 32, 860)) * zoom * 1.414)}px`,
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Loading page {pageNumber}…
            </span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          aria-label={`${PROPOSAL_2027_PDF.title} — Page ${pageNumber}`}
          className={rendered ? 'block' : 'hidden'}
        />
      </div>
      <div className="mt-2 text-[11px] font-medium text-[#5A5A5A] tabular-nums">
        Page {pageNumber} of {pdfDoc.numPages}
      </div>
    </div>
  );
}

export function AnnualProposal2027Section() {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(PROPOSAL_2027_PDF.pageCount);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [viewMode, setViewMode] = useState<'scroll' | 'single'>('scroll');
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(860);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Load original hosted PDF file directly
  useEffect(() => {
    let active = true;
    const loadingTask = pdfjsLib.getDocument({
      url: PROPOSAL_2027_PDF.url,
    });

    loadingTask.promise
      .then((doc) => {
        if (!active) {
          return;
        }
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
      loadingTask.destroy().catch(() => {});
    };
  }, []);

  // Keep viewer width responsive on phones, tablets, and desktops
  useEffect(() => {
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
  }, []);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(numPages, nextPage));
    setCurrentPage(clamped);

    if (viewMode === 'scroll') {
      const target = pageRefs.current[clamped];
      if (target && viewportRef.current) {
        const container = viewportRef.current;
        const top = target.offsetTop - 20;
        container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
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
    <section
      id="proposal-2027"
      className="w-full bg-white py-16 sm:py-22 lg:py-26 border-t border-[#EFEFEF] scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Primary PDF Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <p className="text-[12px] font-medium text-[#1A4331] tracking-[0.01em] mb-3">
              Original Document · {numPages} Pages · {PROPOSAL_2027_PDF.fiscalYear} · Wakiso District, Uganda
            </p>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px] [text-wrap:balance]">
              2027 Annual Proposal
            </h2>

            <p className="mt-3.5 text-[#4A4A4A] text-[14px] sm:text-[15.5px] leading-[1.6] max-w-[600px]">
              Read the complete original 11-page{' '}
              <span className="text-[#111111] font-medium">
                {PROPOSAL_2027_PDF.title}
              </span>{' '}
              directly below, open it full screen, or download the PDF file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={PROPOSAL_2027_PDF.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[12.5px] font-semibold tracking-[0.02em] text-white hover:bg-[#262626] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              VIEW FULL PROPOSAL
            </a>

            <a
              href={PROPOSAL_2027_PDF.url}
              download={PROPOSAL_2027_PDF.downloadFilename}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A4331] px-6 py-2.5 min-h-[44px] text-[12.5px] font-semibold tracking-[0.02em] text-white hover:bg-[#133325] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A4331]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              DOWNLOAD PDF
            </a>
          </div>
        </div>

        {/* Embedded Original PDF Reader Container */}
        <div className="mt-10 sm:mt-12 rounded-[22px] border border-[#E5E5E5] bg-[#F7F7F7] overflow-hidden">
          {/* Reader Controls Toolbar */}
          <div className="bg-white border-b border-[#E5E5E5] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            {/* Left: View Mode Switcher */}
            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="PDF viewer mode"
                className="inline-flex items-center rounded-lg bg-[#F2F2F2] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('scroll')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    viewMode === 'single'
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  Single Page
                </button>
              </div>
            </div>

            {/* Center: Page Jump Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <label htmlFor="proposal-page-select" className="sr-only">
                Jump to page
              </label>
              <select
                id="proposal-page-select"
                value={currentPage}
                onChange={(e) => goToPage(Number(e.target.value))}
                className="h-9 rounded-lg border border-[#E2E2E2] bg-white px-2.5 text-[12px] font-medium text-[#111111] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#111111]/20 cursor-pointer"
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
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Zoom Controls + Full Screen Link */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 0.7}
                aria-label="Zoom out"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleZoomReset}
                title="Reset zoom to fit width"
                className="h-9 px-2.5 rounded-lg border border-[#E2E2E2] bg-white text-[12px] font-medium text-[#111111] hover:bg-[#F5F5F5] tabular-nums transition-colors cursor-pointer whitespace-nowrap"
              >
                {Math.round(zoom * 100)}%
              </button>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 1.75}
                aria-label="Zoom in"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <a
                href={PROPOSAL_2027_PDF.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open original PDF in full screen tab"
                title="Open original PDF in new tab"
                className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E2E2] bg-white text-[#111111] hover:bg-[#F5F5F5] transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewport */}
          <div
            ref={viewportRef}
            className="relative w-full h-[640px] sm:h-[780px] lg:h-[880px] overflow-auto bg-[#E9E7E1] px-3 sm:px-6 py-6 sm:py-8"
          >
            {loading && (
              <div className="h-full flex flex-col items-center justify-center gap-3 text-[#4A4A4A]">
                <Loader2 className="w-7 h-7 animate-spin text-[#1A4331]" aria-hidden="true" />
                <p className="text-[13.5px] font-medium">
                  Loading original 11-page PDF proposal…
                </p>
              </div>
            )}

            {!loading && loadError && (
              <div className="h-full flex flex-col">
                <iframe
                  src={`${PROPOSAL_2027_PDF.url}#view=FitH`}
                  title={PROPOSAL_2027_PDF.title}
                  className="w-full flex-1 min-h-[540px] rounded-lg border border-black/10 bg-white"
                />
              </div>
            )}

            {!loading && !loadError && pdfDoc && (
              <div className="flex flex-col items-center gap-6 sm:gap-8">
                {viewMode === 'scroll' ? (
                  pageNumbers.map((pageNum) => (
                    <PdfPageCanvas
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
                  <PdfPageCanvas
                    key={`single-${currentPage}`}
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

          {/* Bottom Navigation & Download Strip */}
          <div className="bg-white border-t border-[#E5E5E5] px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[12px] text-[#555555] text-center sm:text-left">
              Original hosted PDF · {numPages} complete pages · Unaltered formatting &amp; budget charts
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {viewMode === 'single' && (
                <>
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCDCDC] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage >= numPages}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCDCDC] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </>
              )}
              <a
                href={PROPOSAL_2027_PDF.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#111111] hover:underline underline-offset-4 px-2 py-1"
              >
                VIEW FULL PROPOSAL
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span className="text-[#CCCCCC]" aria-hidden="true">
                ·
              </span>
              <a
                href={PROPOSAL_2027_PDF.url}
                download={PROPOSAL_2027_PDF.downloadFilename}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1A4331] hover:underline underline-offset-4 px-2 py-1"
              >
                DOWNLOAD PDF
                <Download className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
