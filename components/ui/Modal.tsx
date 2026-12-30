'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog primitive with animated open/close states:
 * - role="dialog" + aria-modal + aria-labelledby
 * - moves focus inside on open and returns it to the trigger on close
 * - traps Tab/Shift+Tab, closes on Escape and backdrop click
 * - locks body scroll while open
 * - keeps the last content mounted during the exit transition while
 *   aria-hidden + visibility:hidden remove it from the accessibility tree
 */
export function Modal({
  isOpen,
  onClose,
  labelledBy,
  children,
  className = '',
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [renderedChildren, setRenderedChildren] = useState<React.ReactNode>(children);

  // Remember the latest content so the panel is not empty while its exit
  // transition plays after the parent clears the selected item.
  if (
    children !== null &&
    children !== undefined &&
    children !== false &&
    children !== renderedChildren
  ) {
    setRenderedChildren(children);
  }

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  const content = children ?? renderedChildren;

  return (
    <div
      className="modal-overlay fixed inset-0 z-[60] flex items-center justify-center bg-overlay p-4 backdrop-blur-sm"
      data-state={isOpen ? 'open' : 'closed'}
      aria-hidden={isOpen ? undefined : true}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`modal-panel glass relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-card border p-6 text-surface-foreground shadow-float sm:p-8 ${className}`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-[background-color,transform] duration-200 hover:bg-surface-hover active:scale-95"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        {content}
      </div>
    </div>
  );
}
