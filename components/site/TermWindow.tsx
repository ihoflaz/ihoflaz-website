import type { ReactNode } from 'react';

/** Terminal penceresi çerçevesi: başlık çubuğu + içerik. */
export default function TermWindow({
  title,
  children,
  className = ''
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass flex flex-col ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-void/60 px-4 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 bg-shell-dim" />
          <span className="h-2 w-2 bg-shell-mid" />
          <span className="h-2 w-2 bg-shell-green" />
        </span>
        <span className="truncate font-mono text-sm text-shell-mid">{title}</span>
      </div>
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
}
