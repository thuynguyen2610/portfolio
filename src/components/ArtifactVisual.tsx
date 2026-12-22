import React from 'react';

interface ArtifactVisualProps {
  artifactKey: string;
  expanded?: boolean;
}

export const ArtifactVisual: React.FC<ArtifactVisualProps> = ({ artifactKey, expanded = false }) => {
  const pad = expanded ? 'p-8 md:p-12' : 'p-5 md:p-7';

  switch (artifactKey) {
    /* ============================================================
       CASE STUDY 01 — DEMAND PLANNING
    ============================================================ */
    case 'dp-diagnostic':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} select-none`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">
              Diagnostic &middot; Legacy Forecast Workflow
            </span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">3 Primary Bottlenecks</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 rounded-[14px]">
              <div className="flex items-center justify-between mb-3">
                <span className="type-body-xxs text-[var(--color-ink)]">
                  Disconnected 14-Tab CSV Export
                </span>
                <span className="type-body-xxs text-[var(--color-ink-muted)]">420+ Columns</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 type-body-xxs">
                {['SKU', 'OCT', 'NOV', 'DEC', 'DELTA'].map((h) => (
                  <div key={h} className="bg-[#E8EAED] px-2 py-1 text-[var(--color-ink)]">
                    {h}
                  </div>
                ))}
                {[
                  ['P-1240', '10,200', '9,840', '#REF!', '-14%'],
                  ['P-1249', '8,410', '11,200', '14,900', '+33%'],
                  ['P-1288', '4,100', '4,020', '4,110', '+2%'],
                ].map((row, idx) => (
                  <React.Fragment key={idx}>
                    {row.map((cell, cIdx) => (
                      <div
                        key={cIdx}
                        className={`px-2 py-1.5 bg-[var(--color-card)] border border-[var(--color-hairline)] tabular-nums ${
                          cell === '#REF!' ? 'text-[var(--color-accent-text)] underline' : 'text-[var(--color-ink-muted)]'
                        }`}
                      >
                        {cell}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between gap-3">
              {[
                { n: '01', label: 'No visual baseline', note: 'Planners cross-referenced 4 separate tabs to spot seasonal drift.' },
                { n: '02', label: 'Silent overrides', note: 'Manual adjustments lacked rationale or audit history.' },
                { n: '03', label: 'Batch latency', note: 'Recalculation took 18 minutes per regional cut.' },
              ].map((item) => (
                <div key={item.n} className="border border-[var(--color-hairline)] bg-[var(--color-surface-raised)] p-3 rounded-[14px]">
                  <div className="flex items-baseline gap-2">
                    <span className="type-body-xxs text-[var(--color-accent-text)] tabular-nums">{item.n}</span>
                    <span className="type-body-xxs text-[var(--color-ink)]">{item.label}</span>
                  </div>
                  <p className="mt-1 type-body-xxs font-medium text-[var(--color-ink-muted)]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'dp-wire-matrix':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 01 &middot; Split Canvas</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Chart + Editable Grid</span>
          </div>
          <div className="border border-[var(--color-hairline)] p-4 bg-[var(--color-surface)] space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-3 w-36 bg-[#04111F]/15 rounded-[2px]" />
              <div className="flex gap-2">
                <div className="h-5 w-16 border border-[var(--color-hairline)] bg-[var(--color-card)] rounded-full" />
                <div className="h-5 w-20 bg-[var(--color-accent)] opacity-85 rounded-full" />
              </div>
            </div>
            <div className="bg-[var(--color-card)] border border-[var(--color-hairline)] p-4">
              <svg viewBox="0 0 480 110" className="w-full h-28" aria-hidden="true">
                <line x1="20" y1="90" x2="460" y2="90" stroke="#E8EAED" strokeWidth="1" />
                <line x1="20" y1="55" x2="460" y2="55" stroke="#E8EAED" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="20" y1="20" x2="460" y2="20" stroke="#E8EAED" strokeWidth="1" strokeDasharray="3 3" />
                <path
                  d="M20 75 L100 62 L180 68 L260 44 L340 48 L420 26 L460 22"
                  fill="none"
                  stroke="#5B5F63"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M20 75 L100 62 L180 68 L260 44 L340 34 L420 18 L460 14"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                />
                <circle cx="340" cy="34" r="3.5" fill="var(--color-accent)" />
                <circle cx="420" cy="18" r="3.5" fill="var(--color-accent)" />
              </svg>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-6 border border-[var(--color-hairline)] ${i < 6 ? 'bg-[var(--color-accent-soft)] opacity-75' : 'bg-[var(--color-card)]'}`}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'dp-wire-scenario':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 02 &middot; Override Drawer</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Inline Rationale</span>
          </div>
          <div className="grid grid-cols-12 gap-3 bg-[var(--color-surface)] p-4 border border-[var(--color-hairline)]">
            <div className="col-span-7 space-y-2.5">
              <div className="h-4 w-32 bg-[#04111F]/15" />
              <div className="h-24 bg-[var(--color-card)] border border-[var(--color-hairline)] p-3 flex flex-col justify-between">
                <div className="h-2.5 w-3/4 bg-[#E8EAED]" />
                <div className="h-2.5 w-1/2 bg-[#E8EAED]" />
                <div className="h-2.5 w-2/3 bg-[#E8EAED]" />
              </div>
              <div className="h-14 bg-[var(--color-card)] border border-[var(--color-hairline)]" />
            </div>
            <div className="col-span-5 bg-[var(--color-card)] border border-[var(--color-accent)] p-3 space-y-3">
              <div className="flex justify-between items-center border-b border-[var(--color-hairline)] pb-2">
                <span className="type-body-xxs text-[var(--color-ink)]">Scenario Delta</span>
                <span className="type-body-xxs text-[var(--color-accent-text)] tabular-nums">+12.4%</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-20 bg-[#5B5F63]/30" />
                <div className="h-7 border border-[var(--color-hairline)] bg-[var(--color-surface)]" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-24 bg-[#5B5F63]/30" />
                <div className="h-10 border border-[var(--color-hairline)] bg-[var(--color-surface)]" />
              </div>
              <div className="h-7 bg-[var(--color-accent)] w-full rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'dp-design-forecast':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-hairline)] pb-3 mb-5">
            <div>
              <p className="type-body-xxs text-[var(--color-accent-text)]">High-Fidelity &middot; Forecast Workspace</p>
              <p className="type-body-xs-sb text-[var(--color-ink)]">North America &middot; Q4 Apparel Baseline vs. Promo Lift</p>
            </div>
            <div className="flex items-center gap-4 type-body-xxs tabular-nums">
              <span className="text-[var(--color-ink-muted)]">Accuracy <strong className="text-[var(--color-ink)]">91.4%</strong></span>
              <span className="text-[var(--color-ink-muted)]">Bias <strong className="text-[var(--color-accent-text)]">-1.8%</strong></span>
            </div>
          </div>
          <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 rounded-[14px]">
            <svg viewBox="0 0 600 170" className="w-full h-44" aria-hidden="true">
              {[30, 70, 110, 150].map((y) => (
                <line key={y} x1="36" y1={y} x2="584" y2={y} stroke="#E8EAED" strokeWidth="1" />
              ))}
              <rect x="355" y="18" width="229" height="132" fill="var(--color-accent-soft)" fillOpacity="0.45" />
              <text x="365" y="34" fontSize="12" fontWeight="600" fill="var(--color-accent)" fontFamily="Manrope, sans-serif">FORECAST HORIZON</text>
              <path
                d="M36 122 L115 110 L195 116 L275 88 L355 94 L435 66 L515 58 L584 48"
                fill="none"
                stroke="#5B5F63"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M36 122 L115 110 L195 116 L275 88 L355 82 L435 48 L515 39 L584 29"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.2"
              />
              {[
                [355, 82],
                [435, 48],
                [515, 39],
                [584, 29],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4" fill="#FAFAFA" stroke="var(--color-accent)" strokeWidth="2" />
              ))}
            </svg>
          </div>
        </div>
      );

    case 'dp-design-grid':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Keyboard-First SKU Grid</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">Inline Audit Log</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse type-body-xxs tabular-nums">
              <thead>
                <tr className="border-b border-[var(--color-hairline)] text-[var(--color-ink-muted)]">
                  <th className="py-2 pr-4 font-semibold">SKU</th>
                  <th className="py-2 pr-4 font-semibold">Baseline</th>
                  <th className="py-2 pr-4 font-semibold">Override</th>
                  <th className="py-2 pr-4 font-semibold">Variance</th>
                  <th className="py-2 font-semibold">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-hairline)] text-[var(--color-ink)]">
                {[
                  ['APP-4091', '14,200', '16,500', '+16.2%', 'Early retail launch · M. Chen'],
                  ['APP-4104', '8,900', '8,900', '0.0%', 'System consensus'],
                  ['APP-4118', '22,400', '20,100', '-10.3%', 'Supplier cap Q4 · R. Patel'],
                  ['APP-4190', '5,600', '6,450', '+15.2%', 'Regional campaign lift'],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2.5 pr-4">{row[0]}</td>
                    <td className="py-2.5 pr-4 text-[var(--color-ink-muted)]">{row[1]}</td>
                    <td className="py-2.5 pr-4 font-semibold">{row[2]}</td>
                    <td className="py-2.5 pr-4 text-[var(--color-accent-text)]">{row[3]}</td>
                    <td className="py-2.5 text-[var(--color-ink-muted)]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    /* ============================================================
       CASE STUDY 02 — INVENTORY & REPLENISHMENT
    ============================================================ */
    case 'inv-diagnostic':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Diagnostic &middot; Fragmented PO Signals</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">3 System Silos</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { sys: 'ERP Ledger', lag: 'Updated 24h batch', risk: 'Shows phantom on-hand stock already reserved for transit.' },
              { sys: 'Carrier Portal', lag: 'Manual email PDFs', risk: 'Planners miss port delays until safety stock drops below 4 days.' },
              { sys: 'Vendor Email', lag: 'Unstructured threads', risk: 'Minimum order quantities negotiated outside approval flow.' },
            ].map((node) => (
              <div key={node.sys} className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 rounded-[14px]">
                <p className="type-body-xs-sb text-[var(--color-ink)]">{node.sys}</p>
                <p className="type-body-xxs text-[var(--color-accent-text)] mt-0.5 mb-2">{node.lag}</p>
                <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">{node.risk}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'inv-wire-triage':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 01 &middot; Exception Triage</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Days-of-Cover Sort</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] p-4 space-y-3">
            {[1, 2, 3].map((row) => (
              <div key={row} className="bg-[var(--color-card)] border border-[var(--color-hairline)] p-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 border border-[var(--color-hairline)] bg-[var(--color-surface-raised)]" />
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-32 bg-[#04111F]/20" />
                    <div className="h-2 w-20 bg-[#E8EAED]" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 bg-[#E8EAED]">
                    <div className="h-full bg-[var(--color-accent)]" style={{ width: `${row * 26}%` }} />
                  </div>
                  <div className="h-6 w-16 border border-[var(--color-accent)] rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'inv-wire-timeline':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 02 &middot; Transit Horizon</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Lead-Time Nodes</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] p-5 space-y-6">
            {['WH-WEST · 4 DAYS LEFT', 'WH-CENTRAL · 11 DAYS LEFT'].map((label, idx) => (
              <div key={label} className="space-y-2">
                <div className="flex justify-between type-body-xxs text-[var(--color-ink)]">
                  <span>{label}</span>
                  <span className="text-[var(--color-ink-muted)]">ETA DEC {18 + idx * 4}</span>
                </div>
                <div className="relative flex items-center justify-between pt-1">
                  <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#04111F]/25" />
                  {['PO', 'MFG', 'PORT', 'DC'].map((step, sIdx) => (
                    <div key={step} className="relative z-10 flex flex-col items-center bg-[var(--color-surface)] px-1.5">
                      <div
                        className={`w-3 h-3 rounded-full border border-[var(--color-accent)] ${
                          sIdx <= (idx === 0 ? 2 : 1) ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-card)]'
                        }`}
                      />
                      <span className="mt-1 type-body-xxs text-[var(--color-ink-muted)]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'inv-design-queue':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">High-Fidelity &middot; Replenishment Queue</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">One-Click PO Batch</span>
          </div>
          <div className="space-y-2.5 tabular-nums">
            {[
              { sku: 'KL-904 · Thermal Sensor Pack', hub: 'Oakland DC', stock: '18 / 300', days: '3d cover', qty: '280 units' },
              { sku: 'KL-218 · Modular Crate Hinge', hub: 'Rotterdam DC', stock: '74 / 240', days: '6d cover', qty: '160 units' },
              { sku: 'KL-552 · Valve Manifold B', hub: 'Chicago DC', stock: '140 / 200', days: '14d cover', qty: '60 units' },
            ].map((item, idx) => (
              <div
                key={item.sku}
                className="border border-[var(--color-hairline)] bg-[var(--color-surface)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="type-body-xs-sb text-[var(--color-ink)]">{item.sku}</p>
                  <p className="type-body-xxs text-[var(--color-ink-muted)]">{item.hub} &middot; On hand {item.stock}</p>
                </div>
                <div className="flex items-center gap-4 type-body-xxs">
                  <span className="text-[var(--color-accent-text)]">{item.days}</span>
                  <span className="text-[var(--color-ink-muted)]">Suggested {item.qty}</span>
                  <span
                    className={`px-3 py-1 rounded-full ${
                      idx === 0 ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]' : 'bg-[var(--color-accent-soft)] text-[var(--color-ink)]'
                    }`}
                  >
                    Approve PO
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'inv-design-mobile':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex justify-center`}>
          <div className="w-full max-w-[300px] border border-[#04111F]/25 rounded-[12px] p-4 bg-[var(--color-surface)] space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-2">
              <span className="type-body-xxs text-[var(--color-ink)]">Mobile Exception</span>
              <span className="type-body-xxs text-[var(--color-accent-text)]">3 Pending</span>
            </div>
            <div className="bg-[var(--color-card)] border border-[var(--color-hairline)] p-3 space-y-2">
              <p className="type-body-xs-sb text-[var(--color-ink)]">Oakland DC &middot; KL-904</p>
              <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">3 days of cover remaining. Air freight delta +$420.</p>
              <div className="pt-1 flex gap-2">
                <div className="flex-1 py-1.5 text-center bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xxs rounded-full">
                  Approve
                </div>
                <div className="flex-1 py-1.5 text-center bg-[var(--color-accent-soft)] text-[var(--color-ink)] type-body-xxs rounded-full">
                  Defer
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* ============================================================
       CASE STUDY 03 — ENTERPRISE DESIGN SYSTEM
    ============================================================ */
    case 'ds-diagnostic':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">System Audit &middot; Component Drift</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">19 Duplicate Patterns</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 tabular-nums">
            {[
              { item: 'Primary Buttons', count: '11 variants', note: '6 inconsistent heights' },
              { item: 'Date Pickers', count: '5 libraries', note: 'No keyboard parity' },
              { item: 'Data Tables', count: '7 implementations', note: 'Broken sticky headers' },
              { item: 'Cool Neutrals', count: '34 hex codes', note: '12 failed WCAG AA' },
            ].map((audit) => (
              <div key={audit.item} className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-3.5">
                <p className="type-body-xs-sb text-[var(--color-ink)]">{audit.item}</p>
                <p className="type-body-xs-sb text-[var(--color-accent-text)] mt-1">{audit.count}</p>
                <p className="type-body-xxs font-medium text-[var(--color-ink-muted)] mt-1">{audit.note}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ds-wire-tokens':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Architecture &middot; 3-Tier Token Graph</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Figma + CSS Variables</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { tier: '01. Primitive', examples: ['ink-950 (#04111F)', 'accent-primary', 'canvas-50 (#FAFAFA)'] },
              { tier: '02. Semantic', examples: ['text-primary', 'surface-raised (#F0F2F5)', 'border-hairline (#E8EAED)'] },
              { tier: '03. Component', examples: ['table-cell-padding-y', 'button-primary-bg', 'drawer-width-md'] },
            ].map((t) => (
              <div key={t.tier} className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4">
                <p className="type-body-xs-sb text-[var(--color-ink)] mb-2">{t.tier}</p>
                <ul className="space-y-1.5 type-body-xxs text-[var(--color-ink-muted)]">
                  {t.examples.map((ex) => (
                    <li key={ex} className="bg-[var(--color-card)] border border-[var(--color-hairline)] px-2.5 py-1 text-[var(--color-ink)]">
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ds-wire-table':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Specification &middot; Table Density Modes</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">32px Compact &middot; 44px Comfortable</span>
          </div>
          <div className="space-y-3">
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-3">
              <p className="type-body-xxs text-[var(--color-ink-muted)] mb-2">Compact &middot; 32px Row Height (Analyst Grid)</p>
              <div className="space-y-1">
                <div className="h-6 bg-[var(--color-card)] border border-[var(--color-hairline)]" />
                <div className="h-6 bg-[var(--color-card)] border border-[var(--color-hairline)]" />
              </div>
            </div>
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-3">
              <p className="type-body-xxs text-[var(--color-ink-muted)] mb-2">Comfortable &middot; 44px Row Height (Touch &amp; Review)</p>
              <div className="space-y-1.5">
                <div className="h-9 bg-[var(--color-card)] border border-[var(--color-hairline)]" />
                <div className="h-9 bg-[var(--color-card)] border border-[var(--color-hairline)]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'ds-design-components':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Component Specimen &middot; Controls &amp; States</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">64 Production Modules</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="type-body-xxs text-[var(--color-ink-muted)]">Action Hierarchy</p>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-4 py-2 bg-[var(--color-accent)] text-[var(--color-accent-ink)] type-body-xxs rounded-full">Primary Action</span>
                <span className="px-4 py-2 bg-[var(--color-accent-soft)] text-[var(--color-ink)] type-body-xxs rounded-full">Secondary</span>
                <span className="px-4 py-2 border border-[var(--color-hairline)] text-[var(--color-ink-muted)] type-body-xxs rounded-full">Disabled</span>
              </div>
            </div>
            <div className="space-y-3">
              <p className="type-body-xxs text-[var(--color-ink-muted)]">Input Validation</p>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="px-3 py-2 border border-[var(--color-accent)] bg-[var(--color-card)] type-body-xxs text-[var(--color-ink)] rounded-[4px]">
                  Focused input
                </div>
                <div className="px-3 py-2 border border-[var(--color-hairline)] bg-[var(--color-surface)] type-body-xxs text-[var(--color-ink-muted)] rounded-[4px]">
                  Read-only token
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ds-design-contrast':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Accessibility &middot; WCAG 2.2 Contrast Pairs</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">Verified AA / AAA</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 tabular-nums">
            {[
              { bg: 'var(--color-card)', fg: 'var(--color-ink)', label: 'Canvas', ratio: '18.2:1', grade: 'AAA' },
              { bg: 'var(--color-surface)', fg: 'var(--color-ink)', label: 'Surface', ratio: '16.8:1', grade: 'AAA' },
              { bg: 'var(--color-accent-soft)', fg: 'var(--color-ink)', label: 'Soft', ratio: '14.9:1', grade: 'AAA' },
              { bg: 'var(--color-accent)', fg: 'var(--color-accent-ink)', label: 'Accent', ratio: '4.95:1', grade: 'AA' },
            ].map((pair) => (
              <div
                key={pair.ratio + pair.bg}
                style={{ backgroundColor: pair.bg, color: pair.fg }}
                className="border border-[var(--color-hairline)] p-4 rounded-[14px]"
              >
                <p className="type-h4">{pair.ratio}</p>
                <p className="type-body-xxs mt-1">{pair.grade} &middot; {pair.label}</p>
              </div>
            ))}
          </div>
        </div>
      );

    /* ============================================================
       CASE STUDY 04 — AI SUPPLY CHAIN
    ============================================================ */
    case 'ai-diagnostic':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-5">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Diagnostic &middot; Alert Fatigue</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">68% Dismissed Blindly</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 space-y-2">
              <p className="type-body-xs-sb text-[var(--color-ink)]">Legacy Black-Box Alert</p>
              <div className="bg-[var(--color-card)] border border-[var(--color-hairline)] p-3 type-body-xxs text-[var(--color-ink-muted)]">
                &ldquo;HIGH RISK: Reroute Shipment #88412 immediately.&rdquo;
              </div>
              <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">No cost delta, no SLA impact, no source attribution.</p>
            </div>
            <div className="border border-[var(--color-accent)] bg-[var(--color-surface-raised)] p-4 space-y-2">
              <p className="type-body-xs-sb text-[var(--color-ink)]">Planner Questioning Pattern</p>
              <ul className="type-body-xxs font-medium text-[var(--color-ink-muted)] space-y-1">
                <li>&bull; Which port congestion signal triggered this?</li>
                <li>&bull; How many customer orders are actually exposed?</li>
                <li>&bull; What happens if we hold 24 hours instead?</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 'ai-wire-confidence':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 01 &middot; Rationale Drawer</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Confidence + Evidence</span>
          </div>
          <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] p-4 grid grid-cols-12 gap-4">
            <div className="col-span-7 bg-[var(--color-card)] border border-[var(--color-hairline)] p-4 flex items-center justify-center">
              <svg viewBox="0 0 260 110" className="w-full h-24" aria-hidden="true">
                <circle cx="35" cy="55" r="7" fill="#04111F" />
                <circle cx="130" cy="25" r="6" fill="#FAFAFA" stroke="#5B5F63" strokeWidth="2" />
                <circle cx="130" cy="85" r="6" fill="var(--color-accent)" />
                <circle cx="225" cy="55" r="7" fill="var(--color-accent)" />
                <path d="M42 52 L124 26 L218 52" fill="none" stroke="#5B5F63" strokeDasharray="3 3" strokeWidth="1.5" />
                <path d="M42 58 L124 84 L218 58" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
              </svg>
            </div>
            <div className="col-span-5 bg-[var(--color-card)] border border-[var(--color-hairline)] p-3 space-y-2.5">
              <div className="h-3 w-28 bg-[#04111F]/20" />
              <div className="h-2 w-full bg-[#E8EAED]" />
              <div className="h-2 w-5/6 bg-[#E8EAED]" />
              <div className="h-7 bg-[var(--color-accent)] mt-2 rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'ai-wire-reroute':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Wireframe 02 &middot; Trade-Off Matrix</span>
            <span className="type-body-xxs text-[var(--color-ink-muted)]">3 Mitigation Paths</span>
          </div>
          <div className="grid grid-cols-3 gap-3 type-body-xxs tabular-nums">
            {[
              { path: 'Option A · Hold', cost: '$0', eta: '+4.5d delay', rec: false },
              { path: 'Option B · Rail Split', cost: '+$1,850', eta: 'On time (92%)', rec: true },
              { path: 'Option C · Air Charter', cost: '+$9,400', eta: '-1.0d early', rec: false },
            ].map((opt) => (
              <div
                key={opt.path}
                className={`p-3 border ${opt.rec ? 'border-[var(--color-accent)] bg-[var(--color-surface-raised)]' : 'border-[var(--color-hairline)] bg-[var(--color-surface)]'}`}
              >
                <p className="text-[var(--color-ink)]">{opt.path}</p>
                <p className="font-medium text-[var(--color-ink-muted)] mt-1">{opt.cost}</p>
                <p className={`mt-0.5 ${opt.rec ? 'text-[var(--color-accent-text)]' : 'text-[var(--color-ink)]'}`}>{opt.eta}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ai-design-command':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">High-Fidelity &middot; Confidence Drawer</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">Model Accuracy 91%</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="type-body-xs-sb text-[var(--color-ink)]">
                  Corridor 04 &middot; Shanghai &rarr; Long Beach
                </span>
                <span className="type-body-xxs text-[var(--color-accent-text)]">42 Containers</span>
              </div>
              <p className="type-body-xs text-[var(--color-ink-muted)]">
                Typhoon berth closure adds an estimated 74 hours of vessel queue time. Splitting
                priority SKUs via Busan transshipment preserves 96% of Tier-1 retail SLAs.
              </p>
            </div>
            <div className="md:col-span-5 border border-[var(--color-hairline)] bg-[var(--color-surface-raised)] p-4 space-y-2.5 tabular-nums">
              {[
                ['Weather Signal Weight', '48%'],
                ['Berth Queue Telemetry', '34%'],
                ['Historical Carrier Variance', '18%'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between type-body-xxs border-b border-[var(--color-hairline)] pb-1.5 last:border-b-0 last:pb-0">
                  <span className="font-medium text-[var(--color-ink-muted)]">{k}</span>
                  <span className="text-[var(--color-ink)]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'ai-design-audit':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad}`}>
          <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3 mb-4">
            <span className="type-body-xxs text-[var(--color-ink-muted)]">Explainable Lineage &middot; Override Log</span>
            <span className="type-body-xxs text-[var(--color-accent-text)]">Feedback Loop</span>
          </div>
          <div className="space-y-2 type-body-xxs tabular-nums">
            {[
              ['10:14 UTC', 'Model proposed Rail Split (+$1,850)', '89% conf.'],
              ['10:19 UTC', 'Planner D. Morales adjusted split to 60% priority SKUs', 'Human override'],
              ['10:20 UTC', 'Mitigation dispatched to carrier API · SLA preserved', 'Logged'],
            ].map(([time, desc, tag]) => (
              <div key={time} className="flex items-center justify-between gap-4 border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[var(--color-ink-muted)] shrink-0">{time}</span>
                  <span className="font-medium text-[var(--color-ink)] truncate">{desc}</span>
                </div>
                <span className="text-[var(--color-accent-text)] shrink-0">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      );

    /* ============================================================
       EXPERIMENTS GALLERY SPECIMENS
    ============================================================ */
    case 'exp-tabular-scrub':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>02 &middot; Scrubber</span>
            <span className="text-[var(--color-accent-text)]">60 FPS Gesture</span>
          </div>
          <div className="my-6 space-y-3 tabular-nums">
            <div className="flex items-baseline justify-between">
              <span className="type-body-xs text-[var(--color-ink-muted)]">Safety Stock Buffer</span>
              <span className="type-h2 text-[var(--color-ink)]">
                18.5 <span className="type-body-xs text-[var(--color-ink-muted)]">days</span>
              </span>
            </div>
            <div className="h-8 bg-[var(--color-surface)] border border-[var(--color-hairline)] relative flex items-center px-2">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 mx-[2px] ${
                    i === 14 ? 'h-5 bg-[var(--color-accent)]' : i % 4 === 0 ? 'h-3 bg-[#5B5F63]' : 'h-2 bg-[#E8EAED]'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Precision tick detent for numeric forecasting cells.</p>
        </div>
      );

    case 'exp-command-bar':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>03 &middot; Command Palette</span>
            <span className="text-[var(--color-accent-text)]">Cmd + K</span>
          </div>
          <div className="my-4 border border-[var(--color-accent)] bg-[var(--color-surface)] rounded-[4px] overflow-hidden">
            <div className="px-3 py-2.5 bg-[var(--color-card)] border-b border-[var(--color-hairline)] flex items-center justify-between type-body-xxs">
              <span className="text-[var(--color-ink)]">Filter SKU variance &gt; 15%</span>
              <span className="text-[var(--color-ink-muted)]">ESC</span>
            </div>
            <div className="p-2 space-y-1 type-body-xxs">
              <div className="px-2 py-1.5 bg-[var(--color-accent)] text-[var(--color-accent-ink)] flex justify-between rounded-[2px]">
                <span>Apply Q4 Seasonal Lift</span>
                <span>Enter</span>
              </div>
              <div className="px-2 py-1.5 text-[var(--color-ink-muted)] flex justify-between">
                <span>Compare against 2024 actuals</span>
                <span>Tab</span>
              </div>
            </div>
          </div>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Zero-mouse query syntax for high-density tables.</p>
        </div>
      );

    case 'exp-type-scale':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>04 &middot; Type Scale</span>
            <span>Manrope Hierarchy</span>
          </div>
          <div className="my-4 space-y-1.5">
            <p className="type-h1 text-[var(--color-ink)]">
              H1 · 40px Medium
            </p>
            <p className="type-h2 text-[var(--color-accent-text)]">
              H2 · 28px Medium
            </p>
            <p className="type-body-s text-[var(--color-ink-muted)]">
              Body S Medium · 15px · 150% line height
            </p>
            <p className="type-body-xxs text-[var(--color-ink-muted)]">Body XXS · 12px Semibold</p>
          </div>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Unified Manrope size and weight hierarchy study.</p>
        </div>
      );

    case 'exp-split-diff':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>05 &middot; Variance Diff</span>
            <span>Synchronous Scroll</span>
          </div>
          <div className="my-4 grid grid-cols-2 gap-2 type-body-xxs tabular-nums">
            <div className="bg-[var(--color-surface)] border border-[var(--color-hairline)] p-2.5 space-y-1.5">
              <p className="text-[var(--color-ink-muted)]">Baseline v1</p>
              <p className="text-[var(--color-ink)]">W42: 12,400</p>
              <p className="text-[var(--color-ink)]">W43: 13,100</p>
              <p className="text-[var(--color-ink-muted)]">W44: 11,800</p>
            </div>
            <div className="bg-[var(--color-surface-raised)] border border-[var(--color-accent)] p-2.5 space-y-1.5">
              <p className="text-[var(--color-accent-text)]">Revised v2</p>
              <p className="text-[var(--color-ink)]">W42: 12,400</p>
              <p className="text-[var(--color-accent-text)]">W43: 15,600 (+19%)</p>
              <p className="text-[var(--color-ink-muted)]">W44: 11,800</p>
            </div>
          </div>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Side-by-side plan delta comparison prototype.</p>
        </div>
      );

    case 'exp-route-topology':
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>06 &middot; Route Topology</span>
            <span className="text-[var(--color-accent-text)]">Dynamic + Neutral Graph</span>
          </div>
          <svg viewBox="0 0 320 120" className="w-full h-28 my-3" aria-hidden="true">
            <line x1="30" y1="60" x2="115" y2="30" stroke="#E8EAED" strokeWidth="1.5" />
            <line x1="30" y1="60" x2="115" y2="90" stroke="var(--color-accent)" strokeWidth="1.8" />
            <line x1="115" y1="30" x2="215" y2="45" stroke="#E8EAED" strokeWidth="1.5" />
            <line x1="115" y1="90" x2="215" y2="75" stroke="var(--color-accent)" strokeWidth="1.8" />
            <line x1="215" y1="75" x2="290" y2="60" stroke="var(--color-accent)" strokeWidth="1.8" />
            {[
              [30, 60, true],
              [115, 30, false],
              [115, 90, true],
              [215, 45, false],
              [215, 75, true],
              [290, 60, true],
            ].map(([cx, cy, active], idx) => (
              <circle
                key={idx}
                cx={cx as number}
                cy={cy as number}
                r="5.5"
                fill={active ? 'var(--color-accent)' : '#FAFAFA'}
                stroke={active ? 'var(--color-accent)' : '#04111F'}
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Minimalist network node simplification without map clutter.</p>
        </div>
      );

    case 'exp-drawer-rhythm':
    default:
      return (
        <div className={`w-full bg-[var(--color-card)] ${pad} flex flex-col justify-between min-h-[240px]`}>
          <div className="flex justify-between items-center type-body-xxs text-[var(--color-ink-muted)]">
            <span>07 &middot; Progressive Disclosure</span>
            <span>Sheet Anatomy</span>
          </div>
          <div className="my-4 bg-[var(--color-surface)] border border-[var(--color-hairline)] p-3 grid grid-cols-12 gap-2 h-28">
            <div className="col-span-7 bg-[var(--color-card)] border border-[var(--color-hairline)] p-2 space-y-1.5">
              <div className="h-2 w-1/2 bg-[#E8EAED]" />
              <div className="h-2 w-full bg-[#E8EAED]" />
              <div className="h-2 w-3/4 bg-[#E8EAED]" />
            </div>
            <div className="col-span-5 bg-[var(--color-surface-raised)] border border-[var(--color-accent)] p-2 flex flex-col justify-between">
              <div className="h-2 w-2/3 bg-[#04111F]" />
              <div className="h-5 bg-[var(--color-accent)] rounded-full" />
            </div>
          </div>
          <p className="type-body-xxs font-medium text-[var(--color-ink-muted)]">Context-preserving inspector sheet keeping table scroll intact.</p>
        </div>
      );
  }
};
