'use client';

/**
 * Compressão de foto no navegador, antes do upload (poupa o Supabase Free).
 * - Aceita arquivo de até 30 MB.
 * - Redimensiona para no máximo 1920 px no maior lado (sem ampliar).
 * - Converte para AVIF (qualidade 0.8); se o navegador não codificar AVIF
 *   via canvas, cai para WebP e depois JPEG, nessa ordem.
 * - Orientação EXIF: createImageBitmap com imageOrientation 'from-image'
 *   quando disponível; senão o navegador aplica a orientação ao desenhar.
 */

export const MAX_PHOTO_BYTES = 30 * 1024 * 1024;
export const MAX_PHOTO_SIDE = 1920;
const QUALITY = 0.8;

export interface CompressedPhoto {
  file: File;
  format: 'AVIF' | 'WebP' | 'JPEG';
  width: number;
  height: number;
  originalBytes: number;
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

async function loadBitmap(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; close?: () => void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' } as ImageBitmapOptions);
      return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
    } catch {
      // Alguns navegadores/formatos não aceitam as opções; tenta sem opções.
      try {
        const bitmap = await createImageBitmap(file);
        return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
      } catch { /* cai para <img> abaixo */ }
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('decode'));
      el.src = url;
    });
    return { source: img, width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function compressPhoto(file: File): Promise<CompressedPhoto> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Escolha um arquivo de imagem (foto JPG, PNG, WebP ou similar).');
  }
  if (file.size > MAX_PHOTO_BYTES) {
    throw new Error('A foto precisa ter no máximo 30 MB.');
  }

  let loaded;
  try {
    loaded = await loadBitmap(file);
  } catch {
    throw new Error('Não consegui abrir essa imagem. Se for foto HEIC do iPhone, exporte como JPG e tente de novo.');
  }

  try {
    const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(loaded.width, loaded.height));
    const width = Math.max(1, Math.round(loaded.width * scale));
    const height = Math.max(1, Math.round(loaded.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Seu navegador não conseguiu processar a foto.');
    // Fundo branco: JPEG não tem transparência (PNG com alfa não fica preto).
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(loaded.source, 0, 0, width, height);

    const attempts: Array<{ type: string; format: CompressedPhoto['format']; ext: string }> = [
      { type: 'image/avif', format: 'AVIF', ext: 'avif' },
      { type: 'image/webp', format: 'WebP', ext: 'webp' },
      { type: 'image/jpeg', format: 'JPEG', ext: 'jpg' },
    ];
    for (const attempt of attempts) {
      const blob = await canvasToBlob(canvas, attempt.type);
      // Alguns navegadores devolvem PNG quando não suportam o formato pedido:
      // só aceita se o tipo real for o solicitado.
      if (blob && blob.type === attempt.type) {
        const base = file.name.replace(/\.[^.]+$/, '') || 'foto';
        return {
          file: new File([blob], `${base}.${attempt.ext}`, { type: attempt.type }),
          format: attempt.format,
          width,
          height,
          originalBytes: file.size,
        };
      }
    }
    throw new Error('Seu navegador não conseguiu converter a foto. Tente outro navegador.');
  } finally {
    loaded.close?.();
  }
}

