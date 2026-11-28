import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  title?: string;
  department?: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  title,
  department,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 border border-slate-200 flex flex-col justify-between p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-xs font-mono text-slate-500">
          <span>{department ?? 'Alderbrook Clinical Press'}</span>
          <BookOpen className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </div>
        <div className="my-auto py-4">
          <div className="w-10 h-px bg-[#0F2D4A]/40 mb-3" />
          <p className="font-serif text-lg text-slate-800 leading-snug line-clamp-3">
            {title || alt}
          </p>
        </div>
        <div className="text-[11px] text-slate-400 font-mono">
          ALDERBROOK MEDICAL CENTER
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
}
