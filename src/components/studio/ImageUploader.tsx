import { useRef, useState, type ChangeEvent } from 'react';
import { CheckCircle2, Loader2, Upload, XCircle } from 'lucide-react';
import { putRepoBinary } from '@/services/admin/githubApi';

interface ImageUploaderProps {
  label: string;
  value: string;
  token: string;
  folder: 'articles' | 'events' | 'gear';
  slugHint?: string;
  onChange: (nextUrl: string) => void;
}

const MAX_DIMENSION = 1600;
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB input before compression

function sanitizeFilename(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'image'
  );
}

async function compressImageToBase64(
  file: File,
): Promise<{ base64: string; ext: 'webp' | 'jpg'; previewUrl: string }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Impossible de lire ce fichier image.'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height, 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas non disponible pour la compression.');
    }
    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL('image/webp', 0.84);
    let ext: 'webp' | 'jpg' = 'webp';
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.84);
      ext = 'jpg';
    }

    const commaIndex = dataUrl.indexOf(',');
    const base64 = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : '';
    if (!base64) {
      throw new Error('Encodage de l’image impossible.');
    }
    return { base64, ext, previewUrl: dataUrl };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ImageUploader({
  label,
  value,
  token,
  folder,
  slugHint,
  onChange,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null,
  );

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setStatus({ type: 'error', text: 'Sélectionnez une image (JPG, PNG ou WebP).' });
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus({ type: 'error', text: 'Image trop volumineuse (max 8 Mo).' });
      return;
    }

    setIsUploading(true);
    setStatus(null);
    try {
      const { base64, ext, previewUrl } = await compressImageToBase64(file);
      const stamp = Date.now().toString(36);
      const baseName = sanitizeFilename(slugHint || file.name.replace(/\.[^.]+$/, ''));
      const filePath = `public/images/${folder}/${baseName}-${stamp}.${ext}`;
      const publicUrl = `/images/${folder}/${baseName}-${stamp}.${ext}`;

      await putRepoBinary(
        filePath,
        base64,
        `media(${folder}): upload ${baseName}-${stamp}.${ext}`,
        token,
      );

      setLocalPreview(previewUrl);
      onChange(publicUrl);
      setStatus({
        type: 'ok',
        text: `Image envoyée (${publicUrl}). Visible sur le site après le rebuild (~1 min).`,
      });
    } catch (error) {
      setStatus({
        type: 'error',
        text: error instanceof Error ? error.message : 'Échec de l’upload.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const previewSrc = localPreview || value;

  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
        {label}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setLocalPreview(null);
            onChange(e.target.value);
          }}
          placeholder="https://... ou /images/..."
          className="h-10 flex-1 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => void handleFileChange(e)}
        />
        <button
          type="button"
          disabled={isUploading || !token}
          onClick={() => inputRef.current?.click()}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 border border-[#111111] bg-white px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isUploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {isUploading ? 'Upload…' : 'Uploader'}
        </button>
      </div>

      {status && (
        <p
          role="status"
          className={`flex items-center gap-1.5 text-xs ${
            status.type === 'ok' ? 'text-emerald-700' : 'text-red-600'
          }`}
        >
          {status.type === 'ok' ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{status.text}</span>
        </p>
      )}

      {previewSrc && (
        <div className="overflow-hidden border border-[#deded9] bg-[#F3F3F0] p-1.5">
          <img
            src={previewSrc}
            alt="Aperçu de l'image"
            className="h-28 w-auto object-cover"
          />
        </div>
      )}
    </div>
  );
}
