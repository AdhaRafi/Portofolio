'use client';

import { useState } from 'react';
import { ArrowUpRight, MessageSquare, Send } from 'lucide-react';
import { GithubIcon, InstagramIcon } from './SocialIcons';

// shortcut: placeholder WhatsApp number carried over from existing repo, replace with Adha Rafi's real number before production launch
const WHATSAPP_NUMBER = '6281234567890';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Adha Rafi, nama saya ${name} (${contact}). Pesan: ${message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left column: direct channels */}
          <div data-reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
                08 / Kontak
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
                Diskusikan proyek atau kolaborasi
              </h2>
              <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                Terbuka untuk tawaran pembuatan situs web, perancangan antarmuka di Figma, maupun
                diskusi proyek kolaboratif.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <a
                href="https://github.com/AdhaRafi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 px-4 py-4 transition-colors duration-150 hover:bg-[var(--bg-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] rounded-t-[12px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[var(--text-primary)]">GitHub</p>
                    <p className="truncate font-mono text-[12px] text-[var(--text-muted)]">
                      github.com/AdhaRafi
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://www.instagram.com/rafiiwow_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 px-4 py-4 transition-colors duration-150 hover:bg-[var(--bg-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[var(--text-primary)]">
                      Instagram
                    </p>
                    <p className="truncate font-mono text-[12px] text-[var(--text-muted)]">
                      @rafiiwow_
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-3 px-4 py-4">
                <MessageSquare
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-[var(--text-primary)]">
                    Pesan langsung
                  </p>
                  <p className="font-mono text-[12px] text-[var(--text-muted)]">
                    WhatsApp · Purwokerto, WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: contact form */}
          <div data-reveal data-delay="1" className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-8">
              <div className="mb-6 space-y-1">
                <h3 className="text-[18px] font-medium text-[var(--text-primary)]">
                  Kirim pesan
                </h3>
                <p className="text-[13px] text-[var(--text-muted)]">
                  Formulir ini membuka draf pesan terstruktur langsung ke WhatsApp
                </p>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] text-[var(--text-secondary)]"
                    >
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Budi Setiawan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-10 w-full rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-channel"
                      className="block text-[13px] text-[var(--text-secondary)]"
                    >
                      Email atau WhatsApp
                    </label>
                    <input
                      id="contact-channel"
                      type="text"
                      required
                      placeholder="Email atau nomor WhatsApp"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="h-10 w-full rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] text-[var(--text-secondary)]"
                  >
                    Kebutuhan atau pesan
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Jelaskan ruang lingkup proyek atau hal yang ingin didiskusikan"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 text-[14px] font-medium text-[var(--btn-primary-text)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--btn-primary-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Kirim lewat WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
