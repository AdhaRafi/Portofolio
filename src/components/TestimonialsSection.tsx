'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Star } from 'lucide-react';
import { INITIAL_TESTIMONIALS, type TestimonialItem } from '@/data/testimonials';
import { useLang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';

const ROLE_PRESETS = [
  { id: 'Rekan SMK', en: 'School Peer' },
  { id: 'Klien', en: 'Client' },
  { id: 'Guru', en: 'Mentor' },
  { id: 'Pengunjung', en: 'Visitor' },
];

export default function TestimonialsSection() {
  const { lang, t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(INITIAL_TESTIMONIALS);

  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const STORAGE_KEY = 'rafikuy_testimonials_list';

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTestimonials(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let unsubscribe: (() => void) | null = null;
    let cancelled = false;
    let loaded = false;

    const connectFirebase = async () => {
      if (loaded || cancelled) return;
      loaded = true;
      try {
        const [{ getFirebaseDb }, { ref, onValue }] = await Promise.all([
          import('@/lib/firebase'),
          import('firebase/database'),
        ]);
        if (cancelled) return;
        const db = getFirebaseDb();
        if (db) {
          const testiRef = ref(db, 'testimonials_messages');
          unsubscribe = onValue(testiRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
              const list: TestimonialItem[] = Object.keys(data).map((key) => ({
                id: key,
                ...data[key],
              }));
              list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
              setTestimonials(list);
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
              } catch {
                // Ignore storage write errors
              }
            }
          });
        }
      } catch {
        // Fall back to local/default list when Firebase is unreachable
      }
    };

    // Defer Firebase SDK download & connection until section approaches viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          void connectFirebase();
        }
      },
      { rootMargin: '320px 0px' }
    );
    observer.observe(sectionEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      unsubscribe?.();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    const newTestimonial: TestimonialItem = {
      id: `testi_${Date.now()}`,
      name: name.trim(),
      role: role.trim() || t('Rekan kolaborasi', 'Collaborator'),
      message: message.trim(),
      rating,
      timestamp: Date.now(),
      approved: true,
    };

    try {
      const [{ getFirebaseDb }, { ref, push }] = await Promise.all([
        import('@/lib/firebase'),
        import('firebase/database'),
      ]);
      const db = getFirebaseDb();
      if (db) {
        const testiRef = ref(db, 'testimonials_messages');
        await push(testiRef, newTestimonial);
      }
    } catch {
      // Proceed with local save when offline
    }

    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    try {
      localStorage.setItem('rafikuy_testimonials_list', JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setSubmitting(false);
    setSubmitSuccess(true);
    setName('');
    setRole('');
    setMessage('');
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  const avgRating =
    testimonials.length > 0
      ? (
          testimonials.reduce((acc, t) => acc + (t.rating || 5), 0) / testimonials.length
        ).toFixed(1)
      : '5.0';

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="scroll-mt-16 border-b border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
              {t('07 / Testimoni', '07 / Testimonials')}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
              {t('Ulasan rekan dan klien', 'Notes from peers and clients')}
            </h2>
            <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {t(
                'Catatan kerja sama dari teman sejurusan, rekan tim, dan klien desain',
                'Feedback from classmates, fellow developers, and design collaborators'
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-[13px] tabular-nums text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <Star
                className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{avgRating}</span>
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span className="text-[var(--text-muted)]">
              {testimonials.length} {t('ulasan', 'reviews')}
            </span>
          </div>
        </div>

        {/* Asymmetric 12-col split: form left, clean feed right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Testimonial Form */}
          <div data-reveal data-delay="1" className="lg:col-span-5 surface-card p-6">
            <div className="mb-5 space-y-1">
              <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                {t('Tulis ulasan', 'Leave a review')}
              </h3>
              <p className="text-[13px] text-[var(--text-muted)]">
                {t(
                  'Ulasan tersimpan dan langsung muncul di daftar samping',
                  'Your note is saved and appears immediately in the list'
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Rating picker */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-[13px] text-[var(--text-secondary)]">
                  {t('Penilaian', 'Rating')}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={t(`Beri ${star} dari 5 bintang`, `Rate ${star} out of 5 stars`)}
                      className="flex h-9 w-9 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-[6px] transition-[background-color,transform] duration-150 ease-[var(--ease-spring)] hover:scale-110 hover:bg-[var(--bg-raised)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= rating
                            ? 'fill-[var(--accent)] text-[var(--accent)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                  <span className="ml-1 font-mono text-[12px] tabular-nums text-[var(--text-secondary)]">
                    {rating}.0
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="testi-name"
                  className="block text-[13px] text-[var(--text-secondary)]"
                >
                  {t('Nama', 'Name')}
                </label>
                <input
                  id="testi-name"
                  type="text"
                  placeholder={t('Nama lengkap', 'Full name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={40}
                  required
                  className="h-10 w-full rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="testi-role"
                  className="block text-[13px] text-[var(--text-secondary)]"
                >
                  {t('Hubungan', 'Role / Relation')}
                </label>
                <input
                  id="testi-role"
                  type="text"
                  placeholder={t('Rekan SMK, Klien, atau Guru', 'Peer, Client, or Mentor')}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  maxLength={30}
                  className="h-10 w-full rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  {ROLE_PRESETS.map((preset) => {
                    const label = lang === 'en' ? preset.en : preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setRole(label)}
                        className={`h-8 sm:h-7 cursor-pointer rounded-[6px] border px-3 text-[12px] transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          role === label
                            ? 'border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="testi-message"
                  className="block text-[13px] text-[var(--text-secondary)]"
                >
                  {t('Pesan', 'Message')}
                </label>
                <textarea
                  id="testi-message"
                  placeholder={t('Tulis ulasan singkat', 'Write a short review')}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={280}
                  required
                  rows={3}
                  className="w-full resize-none rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <p
                  aria-live="polite"
                  className="text-[12px] font-mono text-[var(--positive)]"
                >
                  {submitSuccess
                    ? t('Ulasan berhasil disimpan', 'Review saved successfully')
                    : ''}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-4 text-[13px] font-medium text-[var(--btn-primary-text)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--btn-primary-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <span>
                    {submitting
                      ? t('Mengirim', 'Sending')
                      : t('Kirim ulasan', 'Submit review')}
                  </span>
                  <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          {/* Clean static testimonials feed */}
          <div data-reveal-group className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {testimonials.map((testi, idx) => (
              <article
                key={testi.id || idx}
                className="surface-card motion-card flex flex-col justify-between p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] font-mono text-[13px] font-medium text-[var(--text-primary)]"
                      >
                        {testi.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                          {testi.name}
                        </h4>
                        <p className="truncate font-mono text-[12px] text-[var(--text-muted)]">
                          {lang === 'en' && testi.roleEn ? testi.roleEn : testi.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[12px] tabular-nums text-[var(--text-secondary)]">
                      <Star
                        className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{(testi.rating || 5).toFixed(1)}</span>
                    </span>
                  </div>

                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {lang === 'en' && testi.messageEn ? testi.messageEn : testi.message}
                  </p>
                </div>

                <p className="mt-5 border-t border-[var(--border-hairline)] pt-3 font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                  {formatDate(testi.timestamp)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
