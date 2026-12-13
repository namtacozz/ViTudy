'use client';

import { getAssetPath } from '@/lib/assets';

export interface ParsedPage {
  id: string;
  pageNumber: number;
  title: string;
  text: string;
  image?: string;
}

const PDFJS_CDN_BASE = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38';

/**
 * Service to parse real PDF files in browser, extracting both
 * clean text content and high-resolution rendered page images.
 */
export async function parsePdfFile(file: File): Promise<ParsedPage[]> {
  try {
    // Dynamic import to avoid SSR issues with canvas/worker in Next.js
    const pdfjsLib = await import('pdfjs-dist');

    if (typeof window !== 'undefined') {
      // Use local worker copied to public/
      pdfjsLib.GlobalWorkerOptions.workerSrc = getAssetPath('/pdf.worker.min.mjs');
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdfBytes = new Uint8Array(arrayBuffer);

    const openDocument = async () => {
      const loadingTask = pdfjsLib.getDocument({
        data: pdfBytes.slice(),
        cMapUrl: `${PDFJS_CDN_BASE}/cmaps/`,
        cMapPacked: true,
        standardFontDataUrl: `${PDFJS_CDN_BASE}/standard_fonts/`,
      });
      return await loadingTask.promise;
    };

    let pdfDoc: Awaited<ReturnType<typeof openDocument>>;
    try {
      pdfDoc = await openDocument();
    } catch (workerErr) {
      if (typeof window !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `${PDFJS_CDN_BASE}/build/pdf.worker.min.mjs`;
        pdfDoc = await openDocument();
      } else {
        throw workerErr;
      }
    }

    const numPages = pdfDoc.numPages;
    const rawName = file.name.replace(/\.[^/.]+$/, '');
    const pages: ParsedPage[] = [];

    for (let i = 1; i <= numPages; i++) {
      const page = await pdfDoc.getPage(i);

      // 1. Extract text content
      let pageText = '';
      try {
        const textContent = await page.getTextContent();
        pageText = textContent.items
          .map((item: any) => item.str || '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      } catch (err) {
        console.warn(`Lỗi trích xuất chữ trang ${i}:`, err);
      }

      // 2. Render page to image via HTML5 Canvas (cap width at 1100px to protect memory/storage)
      let imageDataUrl: string | undefined = undefined;
      try {
        const baseViewport = page.getViewport({ scale: 1 });
        const renderScale = Math.min(1.4, 1100 / Math.max(1, baseViewport.width));
        const viewport = page.getViewport({ scale: renderScale });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');

        if (ctx) {
          await page.render({
            canvasContext: ctx,
            viewport,
          }).promise;

          imageDataUrl = canvas.toDataURL('image/jpeg', 0.78);
        }
      } catch (err) {
        console.warn(`Lỗi render ảnh trang ${i}:`, err);
      }

      pages.push({
        id: `pdf-page-${i}`,
        pageNumber: i,
        title: `${rawName} - Trang ${i}`,
        text: pageText || (imageDataUrl ? `[Trang ${i} - Bản quét tài liệu]` : `Trang ${i}`),
        image: imageDataUrl,
      });

      // Cleanup memory
      page.cleanup();
    }

    return pages;
  } catch (error) {
    console.error('Lỗi phân tích file PDF:', error);
    throw error;
  }
}
