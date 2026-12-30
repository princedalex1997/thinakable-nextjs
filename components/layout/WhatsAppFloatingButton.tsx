'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/siteData';

const DEFAULT_MESSAGE =
  'Hello Thinkable Innovations, I would like to discuss a requirement.';

export function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [customMsg, setCustomMsg] = useState(DEFAULT_MESSAGE);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const openChat = useCallback(() => {
    setIsMounted(true);
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Unmount after the closing transition completes.
  useEffect(() => {
    if (!isMounted || isOpen) return;
    const timeout = window.setTimeout(() => setIsMounted(false), 200);
    return () => window.clearTimeout(timeout);
  }, [isMounted, isOpen]);

  // Focus the message field, close on Escape, and restore focus on close.
  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const focusTimeout = window.setTimeout(() => textareaRef.current?.focus(), 120);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeChat();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimeout);
      document.removeEventListener('keydown', handleKeyDown);
      trigger?.focus();
    };
  }, [isOpen, closeChat]);

  const message = customMsg.trim() || DEFAULT_MESSAGE;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneClean.replace('+', '')}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isMounted && (
        <div
          id="whatsapp-chat-panel"
          role="dialog"
          aria-label="WhatsApp chat"
          data-state={isOpen ? 'open' : 'closed'}
          className="chat-panel w-[min(20rem,calc(100vw-2rem))] rounded-card border border-border bg-surface p-4 text-surface-foreground shadow-lift"
        >
          <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-foreground">Thinkable Innovations</p>
                <p className="text-[11px] font-medium text-muted">Direct WhatsApp chat</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close WhatsApp chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-[background-color,transform] duration-200 hover:bg-surface-muted active:scale-95"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <label
            htmlFor="whatsapp-message"
            className="mt-3 block text-xs font-semibold text-foreground"
          >
            Your message
          </label>
          <textarea
            id="whatsapp-message"
            ref={textareaRef}
            rows={3}
            value={customMsg}
            onChange={(event) => setCustomMsg(event.target.value)}
            className="input-field mt-1.5 resize-none text-xs"
          />

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeChat}
            className="btn-primary group mt-3 w-full text-xs"
          >
            <span>Continue on WhatsApp</span>
            <Send
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            Nothing is sent until you press send inside WhatsApp.
          </p>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={openChat}
        aria-label="Open WhatsApp chat"
        aria-expanded={isOpen}
        aria-controls="whatsapp-chat-panel"
        className="btn-primary group rounded-full px-4 py-3 text-xs shadow-lift"
      >
        <MessageSquare
          className="h-4 w-4 transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
        <span className="sm:hidden">Chat</span>
      </button>
    </div>
  );
}
