'use client';

const METRICS = [
  {
    value: '101',
    label: 'Bintang GitHub',
    note: 'antigravity-mcp-starter-pack',
  },
  {
    value: '9',
    label: 'Proyek unggulan',
    note: 'Web, 3D, mobile & open source',
  },
  {
    value: 'Juara 1',
    label: 'POCO Extreme League S3',
    note: 'Regional Banyumas, 2024',
  },
  {
    value: 'PPLG',
    label: 'SMK Telkom Purwokerto',
    note: 'Rekayasa perangkat lunak',
  },
];

export default function StatsSection() {
  return (
    <section
      aria-label="Ringkasan capaian"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div data-reveal className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="space-y-1 border-l border-[var(--border-hairline)] pl-4"
            >
              <div
                className={`font-mono text-[28px] sm:text-[32px] font-medium leading-none tabular-nums tracking-[-0.02em] ${
                  idx === 0 ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {metric.value}
              </div>
              <p className="pt-1 text-[14px] font-medium text-[var(--text-primary)]">
                {metric.label}
              </p>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                {metric.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
