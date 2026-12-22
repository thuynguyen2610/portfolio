import React from 'react';
import {
  BookOpen,
  FileText,
  GitPullRequest,
  Megaphone,
} from 'lucide-react';

interface ProjectShowcaseThumbProps {
  slug: string;
  compact?: boolean;
}

const BACKDROP_STYLES: Record<string, string> = {
  'enterprise-design-system': 'var(--card-3-bg)',
  'platform-experience': 'var(--card-4-bg)',
  'design-operations': 'var(--card-1-bg)',
  'ai-assistant-financial-planning': 'var(--card-4-bg)',
  'oms-digital-formulator': 'var(--card-3-bg)',
  'demand-planning': 'var(--card-3-bg)',
  'instacolr': 'var(--card-2-bg)',
  'inventory-replenishment': 'var(--card-2-bg)',
  'contentbird': 'var(--card-1-bg)',
};

const StatusPhoneBar: React.FC = () => (
  <div className="flex items-center justify-between px-2.5 pt-1.5 pb-1 text-[7px] font-semibold text-[#04111F]">
    <span className="tabular-nums">9:41</span>
    <div className="flex items-center gap-1" aria-hidden="true">
      <svg viewBox="0 0 14 9" className="w-2.5 h-1.5 fill-[#04111F]">
        <rect x="0" y="6" width="2" height="3" rx="0.5" />
        <rect x="3" y="4.5" width="2" height="4.5" rx="0.5" />
        <rect x="6" y="2.5" width="2" height="6.5" rx="0.5" />
        <rect x="9" y="0.5" width="2" height="8.5" rx="0.5" />
      </svg>
      <div className="w-3 h-1.5 rounded-[1.5px] border border-[#04111F]/60 p-[1px] flex items-center">
        <div className="w-full h-full bg-[#04111F] rounded-[0.5px]" />
      </div>
    </div>
  </div>
);

const TogglePill: React.FC<{ active?: boolean }> = ({ active = false }) => (
  <span
    className={`inline-flex items-center w-6 h-3.5 rounded-full p-[2px] transition-colors ${
      active ? 'bg-[var(--color-accent)] justify-end' : 'bg-[#D6DAE0] justify-start'
    }`}
  >
    <span className="w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
  </span>
);

export const ProjectShowcaseThumb: React.FC<ProjectShowcaseThumbProps> = ({
  slug,
  compact = false,
}) => {
  const backdrop = BACKDROP_STYLES[slug] ?? BACKDROP_STYLES['enterprise-design-system'];

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[4/3] w-full overflow-hidden select-none ring-1 ring-inset ring-[#04111F]/[0.05] ${
        compact ? 'rounded-[20px] sm:rounded-[32px]' : 'rounded-[32px]'
      }`}
      style={{ backgroundImage: backdrop }}
    >
      {/* Subtle luminous top sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div
        className={
          compact
            ? 'max-sm:w-[192%] max-sm:h-[192%] max-sm:scale-[0.52] max-sm:origin-top-left w-full h-full'
            : 'w-full h-full'
        }
      >

      {/* ============================================================
          02 · PLATFORM EXPERIENCE (Transparent PNG over dynamic theme backdrop)
      ============================================================ */}
      {slug === 'platform-experience' && (
        <div className="relative h-full w-full p-2 sm:p-3 flex items-center justify-center overflow-hidden">
          <img
            src="/assets/case-studies/platform/thumb-trimmed.png"
            alt="Platform Experience Card Gallery connected to KPI Impact, Orders, Forecasting KPIs, and Exceptions cards"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* ============================================================
          03 · DESIGN OPERATIONS & ENABLEMENT (Visual Design Ops process diagram)
      ============================================================ */}
      {slug === 'design-operations' && (
        <div className="relative h-full w-full p-4 sm:p-6 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-[20px] sm:rounded-[24px] bg-white/95 backdrop-blur-xs shadow-[0_20px_50px_rgba(4,17,31,0.10)] ring-1 ring-[#04111F]/[0.06] flex flex-col justify-between p-3.5 sm:p-5 overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
            {/* Header */}
            <div className="flex items-start justify-between gap-2 shrink-0">
              <div>
                <div className="text-[6.5px] sm:text-[7.5px] uppercase tracking-[0.12em] font-semibold text-[var(--color-accent-text)] leading-none">
                  Design Ops Process
                </div>
                <div className="mt-1 text-[10.5px] sm:text-[13px] font-semibold tracking-tight text-[#04111F] leading-tight">
                  Continuous Workflow
                </div>
              </div>
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--color-secondary-bg)] text-[6px] sm:text-[7px] font-semibold text-[var(--color-ink)] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                <span>Quarterly Cycle</span>
              </div>
            </div>

            {/* Cyclical 4-Stage Process Diagram */}
            <div className="relative flex-1 my-2.5 sm:my-3 flex items-center justify-center">
              {/* SVG Flow Loop Connectors */}
              <svg
                viewBox="0 0 360 190"
                className="absolute inset-0 w-full h-full pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="dops-arrow"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto"
                  >
                    <path d="M1 1.5L6 4L1 6.5" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>
                </defs>
                {/* Top: 01 -> 02 */}
                <path
                  d="M148 42 H208"
                  stroke="var(--color-accent)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  markerEnd="url(#dops-arrow)"
                />
                {/* Right: 02 -> 03 */}
                <path
                  d="M286 72 V114"
                  stroke="var(--color-accent)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  markerEnd="url(#dops-arrow)"
                />
                {/* Bottom: 03 -> 04 */}
                <path
                  d="M212 148 H152"
                  stroke="var(--color-accent)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  markerEnd="url(#dops-arrow)"
                />
                {/* Left: 04 -> 01 */}
                <path
                  d="M74 118 V76"
                  stroke="var(--color-accent)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  markerEnd="url(#dops-arrow)"
                />
              </svg>

              {/* 2x2 Process Nodes + Center Hub */}
              <div className="relative z-10 w-full h-full grid grid-cols-2 grid-rows-2 gap-x-6 sm:gap-x-8 gap-y-5 sm:gap-y-6">
                {/* 01 · Documentation */}
                <div className="rounded-[12px] sm:rounded-[14px] bg-[#FAFBFC] ring-1 ring-[#04111F]/[0.07] p-2 sm:p-2.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-[7px] bg-[var(--color-dark-1)] flex items-center justify-center shrink-0">
                      <BookOpen className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[var(--color-accent-soft)]" aria-hidden="true" />
                    </span>
                    <span className="text-[6px] sm:text-[7px] font-semibold tabular-nums text-[#5B5F63]">
                      01
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="text-[7.5px] sm:text-[9px] font-semibold text-[#04111F] leading-tight">
                      Documentation
                    </div>
                    <div className="text-[5.5px] sm:text-[6.5px] text-[#5B5F63] leading-snug mt-0.5 truncate">
                      UX guidelines &amp; specs
                    </div>
                  </div>
                </div>

                {/* 02 · Writing Sprints */}
                <div className="rounded-[12px] sm:rounded-[14px] bg-[#FAFBFC] ring-1 ring-[#04111F]/[0.07] p-2 sm:p-2.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-[7px] bg-[var(--color-accent)] flex items-center justify-center shrink-0">
                      <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[var(--color-accent-ink)]" aria-hidden="true" />
                    </span>
                    <span className="text-[6px] sm:text-[7px] font-semibold tabular-nums text-[#5B5F63]">
                      02
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="text-[7.5px] sm:text-[9px] font-semibold text-[#04111F] leading-tight">
                      Writing Sprints
                    </div>
                    <div className="text-[5.5px] sm:text-[6.5px] text-[#5B5F63] leading-snug mt-0.5 truncate">
                      Backlog &middot; Scope &middot; Workshop
                    </div>
                  </div>
                </div>

                {/* 04 · Quarterly Updates */}
                <div className="rounded-[12px] sm:rounded-[14px] bg-[#FAFBFC] ring-1 ring-[#04111F]/[0.07] p-2 sm:p-2.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-[7px] bg-[#0F766E] flex items-center justify-center shrink-0">
                      <Megaphone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" aria-hidden="true" />
                    </span>
                    <span className="text-[6px] sm:text-[7px] font-semibold tabular-nums text-[#5B5F63]">
                      04
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="text-[7.5px] sm:text-[9px] font-semibold text-[#04111F] leading-tight">
                      UX Updates
                    </div>
                    <div className="text-[5.5px] sm:text-[6.5px] text-[#5B5F63] leading-snug mt-0.5 truncate">
                      Quarterly roll-outs
                    </div>
                  </div>
                </div>

                {/* 03 · Design Reviews */}
                <div className="rounded-[12px] sm:rounded-[14px] bg-[#FAFBFC] ring-1 ring-[#04111F]/[0.07] p-2 sm:p-2.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-[7px] bg-[#1E293B] flex items-center justify-center shrink-0">
                      <GitPullRequest className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#5EEAD4]" aria-hidden="true" />
                    </span>
                    <span className="text-[6px] sm:text-[7px] font-semibold tabular-nums text-[#5B5F63]">
                      03
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="text-[7.5px] sm:text-[9px] font-semibold text-[#04111F] leading-tight">
                      Design Reviews
                    </div>
                    <div className="text-[5.5px] sm:text-[6.5px] text-[#5B5F63] leading-snug mt-0.5 truncate">
                      Governance &amp; alignment
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Hub Badge */}
              <div
                className="pointer-events-none absolute z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full text-white shadow-[0_8px_24px_rgba(4,17,31,0.18)] ring-[3px] ring-white flex flex-col items-center justify-center text-center"
                style={{
                  background:
                    'linear-gradient(135deg, var(--color-dark-1) 0%, var(--color-dark-2) 100%)',
                }}
              >
                <span className="text-[6px] sm:text-[7px] font-semibold tracking-wide leading-none whitespace-nowrap">
                  Design Ops
                </span>
                <span className="mt-0.5 text-[4.5px] sm:text-[5.5px] text-white/70 leading-none whitespace-nowrap">
                  Shared Loop
                </span>
              </div>
            </div>

            {/* Bottom Key Stats Strip */}
            <div className="pt-2 border-t border-[#04111F]/[0.07] flex items-center justify-between gap-2 text-[6px] sm:text-[7px] tabular-nums shrink-0">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-[#04111F]">400+</span>
                <span className="text-[#5B5F63]">Weekly visits</span>
              </div>
              <span className="h-2.5 w-px bg-[#04111F]/10" aria-hidden="true" />
              <div className="flex items-center gap-1">
                <span className="font-semibold text-[var(--color-accent-text)]">65+</span>
                <span className="text-[#5B5F63]">Articles</span>
              </div>
              <span className="h-2.5 w-px bg-[#04111F]/10" aria-hidden="true" />
              <div className="flex items-center gap-1">
                <span className="font-semibold text-[#04111F]">7+2</span>
                <span className="text-[#5B5F63]">Design &amp; writers</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          04 · AI-POWERED FINANCIAL PLANNING (Transparent PNG matching Design Ops scale over dynamic theme backdrop)
      ============================================================ */}
      {slug === 'ai-assistant-financial-planning' && (
        <div
          className="relative h-full w-full p-1.5 sm:p-2 flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 72% 58% at 18% 14%, color-mix(in srgb, var(--color-accent-glow) 48%, transparent) 0%, transparent 65%), radial-gradient(ellipse 70% 60% at 86% 24%, color-mix(in srgb, var(--color-accent-soft) 45%, transparent) 0%, transparent 68%), radial-gradient(ellipse 80% 55% at 50% 100%, color-mix(in srgb, var(--color-accent) 24%, transparent) 0%, transparent 72%)',
          }}
        >
          <img
            src="/assets/case-studies/ai-financial/thumb-cmfp-trimmed.png"
            alt="Blue Yonder Cognitive Merchandise Financial Planning interface with conversational Digital Assistant panel"
            referrerPolicy="no-referrer"
            className="relative z-10 w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </div>
      )}

      {/* ============================================================
          06 · OMS DIGITAL FORMULATOR (Two-phone upright showcase using real OMS screens)
      ============================================================ */}
      {(slug === 'oms-digital-formulator' || slug === 'demand-planning') && (
        <div className="relative h-full w-full flex items-end justify-center px-[7%] pt-[6%] overflow-hidden">
          <div className="w-full h-full flex items-end justify-center gap-[5%]">
            {/* Left Phone · Technical Specification (smaller, higher, floating) */}
            <div className="relative w-[37%] self-center -translate-y-[2%] rounded-[20px] sm:rounded-[28px] bg-[#0B0D12] p-[4px] sm:p-[6px] shadow-[0_18px_42px_rgba(4,17,31,0.18)] ring-1 ring-white/55 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[5%]">
              <div className="relative rounded-[16px] sm:rounded-[22px] bg-white overflow-hidden flex flex-col">
                {/* Centered subtle notch */}
                <div
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[38%] h-[8px] sm:h-[11px] bg-[#0B0D12] rounded-b-[6px] sm:rounded-b-[9px] z-10"
                  aria-hidden="true"
                />
                <div className="shrink-0 bg-white pt-[1px]">
                  <StatusPhoneBar />
                </div>
                <img
                  src="/assets/case-studies/oms/thumb-screen-tech.png"
                  alt="OMS Technical Specification mobile screen"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Right Phone · Suggested Formulations (larger, lower, anchored past bottom edge) */}
            <div className="relative w-[44%] translate-y-[14%] rounded-[22px] sm:rounded-[32px] bg-[#0B0D12] p-[4.5px] sm:p-[7px] shadow-[0_24px_54px_rgba(4,17,31,0.22)] ring-1 ring-white/55 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[11%]">
              <div className="relative rounded-[18px] sm:rounded-[25px] bg-white overflow-hidden flex flex-col">
                {/* Centered subtle notch */}
                <div
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[38%] h-[9px] sm:h-[12px] bg-[#0B0D12] rounded-b-[7px] sm:rounded-b-[10px] z-10"
                  aria-hidden="true"
                />
                <div className="shrink-0 bg-white pt-[2px]">
                  <StatusPhoneBar />
                </div>
                <img
                  src="/assets/case-studies/oms/thumb-screen-suggested.png"
                  alt="OMS Suggested Formulations mobile screen"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          05 · INSTACOLR (Transparent PNG over dynamic theme-reactive backdrop)
      ============================================================ */}
      {slug === 'instacolr' && (
        <div
          className="relative h-full w-full flex items-end justify-center pt-3 px-2 sm:pt-4 sm:px-3 overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 72% 58% at 18% 14%, color-mix(in srgb, var(--color-accent-glow) 52%, transparent) 0%, transparent 65%), radial-gradient(ellipse 70% 60% at 86% 24%, color-mix(in srgb, var(--color-accent-soft) 48%, transparent) 0%, transparent 68%), radial-gradient(ellipse 80% 55% at 50% 100%, color-mix(in srgb, var(--color-accent) 28%, transparent) 0%, transparent 72%)',
          }}
        >
          <img
            src="/assets/aistudio/Portfolio_thumbnail_mymatch_12fd78d8.png"
            alt="My Match tablet interface capturing target colour with L*a*b* values"
            referrerPolicy="no-referrer"
            className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(4,17,31,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] origin-bottom"
          />
        </div>
      )}

      {/* ============================================================
          03 · INVENTORY MANAGEMENT & REPLENISHMENT (Legacy fallback)
      ============================================================ */}
      {slug === 'inventory-replenishment' && (
        <div className="relative h-full w-full overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-start gap-3 sm:gap-4 -rotate-[11deg] scale-[1.04] translate-y-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:-rotate-[9deg]">
              {/* Left Phone */}
              <div className="w-[102px] sm:w-[122px] h-[220px] sm:h-[260px] rounded-[20px] bg-white shadow-[0_16px_38px_rgba(4,17,31,0.14)] ring-1 ring-[#04111F]/[0.06] overflow-hidden flex flex-col p-2.5 translate-y-5">
                <StatusPhoneBar />
                <div className="mt-1 rounded-[10px] bg-[#04111F] text-white p-2">
                  <div className="text-[6.5px] text-[var(--color-accent-soft)]">Oakland Hub</div>
                  <div className="text-[9px] font-semibold mt-0.5 tabular-nums">2.4 Days Cover</div>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    ['SKU-402', 'Critical'],
                    ['SKU-819', 'Reorder'],
                    ['SKU-104', 'Healthy'],
                  ].map(([sku, st]) => (
                    <div
                      key={sku}
                      className="rounded-[7px] bg-[#F0F2F5] px-2 py-1.5 flex items-center justify-between text-[7px]"
                    >
                      <span className="font-semibold text-[#04111F]">{sku}</span>
                      <span className="text-[var(--color-accent-text)] font-semibold">{st}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] text-center py-1.5 text-[7px] font-semibold">
                  Approve PO
                </div>
              </div>

              {/* Center Hero Phone */}
              <div className="w-[116px] sm:w-[138px] h-[245px] sm:h-[290px] rounded-[22px] bg-white shadow-[0_22px_46px_rgba(4,17,31,0.16)] ring-1 ring-[#04111F]/[0.06] overflow-hidden flex flex-col">
                <StatusPhoneBar />
                <div className="px-2.5 pt-1 flex-1 flex flex-col">
                  <div
                    className="h-24 sm:h-28 rounded-[12px] p-2.5 flex flex-col justify-between text-white"
                    style={{
                      background:
                        'linear-gradient(145deg, var(--color-dark-1) 0%, var(--color-dark-2) 48%, var(--color-accent) 100%)',
                    }}
                  >
                    <div className="text-[6.5px] uppercase tracking-wider text-white/80">
                      Inbound Transit
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold leading-tight">
                        Container #4821
                      </div>
                      <div className="text-[7px] text-[var(--color-accent-soft)] mt-0.5">Arriving Dec 18 · Rotterdam</div>
                    </div>
                  </div>

                  {/* 4-Node Track */}
                  <div className="mt-2.5 rounded-[10px] bg-[#F0F2F5] p-2">
                    <div className="flex items-center justify-between text-[6.5px] font-semibold text-[#5B5F63] mb-1.5">
                      <span>PO</span>
                      <span>MFG</span>
                      <span className="text-[var(--color-accent-text)]">PORT</span>
                      <span>DC</span>
                    </div>
                    <div className="relative h-1.5 rounded-full bg-[#E8EAED] flex items-center">
                      <div className="h-full w-[72%] rounded-full bg-[var(--color-accent)]" />
                    </div>
                  </div>

                  <div className="mt-2 space-y-1.5 text-[7px]">
                    <div className="flex justify-between">
                      <span className="text-[#5B5F63]">On-Hand Units</span>
                      <span className="font-semibold text-[#04111F] tabular-nums">120 / 400</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5B5F63]">MOQ Match</span>
                      <span className="font-semibold text-[var(--color-accent-text)] tabular-nums">350 Units</span>
                    </div>
                  </div>

                  <div className="mt-auto mb-2.5 rounded-full bg-[#04111F] text-white text-center py-1.5 text-[7px] font-semibold">
                    Confirm 11:00 Cutoff
                  </div>
                </div>
              </div>

              {/* Right Phone */}
              <div className="w-[108px] sm:w-[126px] h-[230px] sm:h-[272px] rounded-[20px] bg-white shadow-[0_18px_40px_rgba(4,17,31,0.14)] ring-1 ring-[#04111F]/[0.06] overflow-hidden flex flex-col p-2.5 translate-y-2">
                <StatusPhoneBar />
                <div className="mt-1 rounded-full bg-[#F0F2F5] px-2.5 py-1 text-[7px] text-[#5B5F63]">
                  Search hubs...
                </div>
                <div className="mt-2 space-y-2">
                  {[
                    { hub: 'Chicago DC', pct: '82%', cover: '14d cover' },
                    { hub: 'Rotterdam Hub', pct: '44%', cover: '6d cover' },
                    { hub: 'Oakland East', pct: '22%', cover: '2.4d cover' },
                    { hub: 'Newark Port', pct: '68%', cover: '11d cover' },
                  ].map((item) => (
                    <div key={item.hub} className="space-y-1">
                      <div className="flex items-center justify-between text-[7px]">
                        <span className="font-semibold text-[#04111F]">{item.hub}</span>
                        <span className="text-[#5B5F63] tabular-nums">{item.cover}</span>
                      </div>
                      <div className="h-1 rounded-full bg-[#E8EAED] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--color-accent)]"
                          style={{ width: item.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          01 · ENTERPRISE DESIGN SYSTEM (Transparent PNG over dynamic theme backdrop)
      ============================================================ */}
      {slug === 'enterprise-design-system' && (
        <div className="relative h-full w-full p-2.5 sm:p-4 flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/Design_system___Portfolio_thumbnail03_5e119733.png"
            alt="Enterprise Design System showcase featuring fonts, colors, product icons, alerts, and cards"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* ============================================================
          07 · CONTENTBIRD SAAS PLATFORM (Straight-standing real product screens over dynamic theme backdrop)
      ============================================================ */}
      {slug === 'contentbird' && (
        <div className="relative h-full w-full overflow-hidden">
          {/* Back Window · Project-level Analytics */}
          <div className="absolute top-[9%] left-[6%] w-[75%] rounded-[10px] sm:rounded-[14px] bg-white overflow-hidden shadow-[0_18px_44px_rgba(4,17,31,0.14)] ring-1 ring-[#04111F]/[0.08] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[2%]">
            <img
              src="/assets/case-studies/contentbird/thumb-analytics.jpg"
              alt="Contentbird project-level analytics dashboard"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>

          {/* Front Window · Editorial Calendar */}
          <div className="absolute bottom-[8%] right-[6%] w-[64%] rounded-[10px] sm:rounded-[14px] bg-white overflow-hidden shadow-[0_24px_56px_rgba(4,17,31,0.20)] ring-1 ring-[#04111F]/[0.10] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[3%]">
            <img
              src="/assets/case-studies/contentbird/thumb-calendar.jpg"
              alt="Contentbird editorial calendar view"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
