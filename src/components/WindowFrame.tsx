import type { ReactNode } from 'react';

interface WindowFrameProps {
  children: ReactNode;
  rightContent?: ReactNode;
  className?: string;
  onCloseClick?: () => void;
  closeLabel?: string;
}

export function WindowFrame({
  children,
  rightContent,
  className = '',
  onCloseClick,
  closeLabel = 'Close window',
}: WindowFrameProps) {
  return (
    <div
      className={`rounded-[20px] bg-surface-container-low border border-outline-variant overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant">
        <div className="flex items-center gap-2" aria-hidden={!onCloseClick}>
          {onCloseClick ? (
            <button
              type="button"
              onClick={onCloseClick}
              aria-label={closeLabel}
              className="w-3 h-3 rounded-full bg-window-close hover:opacity-85 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            />
          ) : (
            <span className="w-3 h-3 rounded-full bg-window-close" />
          )}
          <span className="w-3 h-3 rounded-full bg-window-minimize" />
          <span className="w-3 h-3 rounded-full bg-window-expand" />
        </div>
        {rightContent ? <div className="flex items-center">{rightContent}</div> : null}
      </div>
      {children}
    </div>
  );
}
