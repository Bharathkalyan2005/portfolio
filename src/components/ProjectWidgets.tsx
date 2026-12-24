import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle,
  Cpu,
  Database,
  FileText,
  Home,
  Languages,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ProjectWidgetType } from '../data/portfolioData';

export interface WidgetProps {
  type: ProjectWidgetType;
  isDark?: boolean;
}

export const ProjectWidget: React.FC<WidgetProps> = ({ type, isDark = false }) => {
  switch (type) {
    case 'rag':
      return <RAGWidget isDark={isDark} />;
    case 'businexa':
      return <BusinexaWidget isDark={isDark} />;
    case 'salary':
      return <SalaryPredictorWidget isDark={isDark} />;
    case 'netflix':
      return <NetflixWidget isDark={isDark} />;
    case 'ems':
      return <SuciHomeWidget isDark={isDark} />;
    case 'astrology':
      return <AstrologyWidget isDark={isDark} />;
    default:
      return null;
  }
};

// 1. Financial Annual Report Risk Analyst (Multi-Year RAG Pipeline)
const RAGWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';

  const [activeStep, setActiveStep] = useState<number>(0);

  const stages = [
    { label: 'Filings', detail: "Apple FY2021–FY2025 10-K filings" },
    { label: 'Chunks', detail: '736 indexed chunks in PostgreSQL + pgvector' },
    { label: 'Hybrid search', detail: 'Vector + keyword search with Reciprocal Rank Fusion' },
    { label: 'Reranking', detail: 'Reranks retrieved candidate chunks' },
    { label: 'Cited answer', detail: 'Financial & risk answer with source citations' },
  ];

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2 font-bold">
          <Database className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span>Multi-Year RAG Pipeline</span>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-0.5"
          style={{
            background: '#FFD84D',
            border: `1.5px solid ${ink}`,
            borderRadius: '4px',
            color: '#111111',
          }}
        >
          pgvector · 736 chunks
        </span>
      </div>

      {/* Flow: Filings -> Chunks -> Hybrid search -> Reranking -> Cited answer */}
      <div className="flex flex-wrap items-center gap-1.5">
        {stages.map((stage, idx) => {
          const isActive = activeStep === idx;
          return (
            <React.Fragment key={stage.label}>
              <button
                type="button"
                onClick={() => setActiveStep(idx)}
                className="px-2 py-1 font-bold text-[10px] transition-all cursor-pointer"
                style={{
                  background: isActive ? '#6FE8E0' : (isDark ? '#252525' : '#FFFFFF'),
                  border: `2px solid ${ink}`,
                  borderRadius: '6px',
                  color: isActive ? '#111111' : ink,
                  boxShadow: isActive ? `2px 2px 0px ${shadowColor}` : 'none',
                }}
              >
                {stage.label}
              </button>
              {idx < stages.length - 1 && (
                <ArrowRight className="w-3 h-3 shrink-0" style={{ color: mutedText }} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        className="p-2.5 rounded-lg text-[11px]"
        style={{
          background: isDark ? '#252525' : '#FFFFFF',
          border: `2px solid ${ink}`,
        }}
      >
        <span className="font-black">{stages[activeStep].label}:</span>{' '}
        <span style={{ color: mutedText }}>{stages[activeStep].detail}</span>
      </div>

      <div
        className="grid grid-cols-3 gap-2 p-2.5 rounded-lg text-center"
        style={{
          background: '#A8F5A2',
          border: `2px solid ${ink}`,
          color: '#111111',
        }}
      >
        <div>
          <p className="text-[9px] font-bold uppercase">Eval Set</p>
          <p className="text-xs font-black">55 questions</p>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase">Recall@5</p>
          <p className="text-xs font-black">49.1% → 69.1%</p>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase">MRR</p>
          <p className="text-xs font-black">0.32 → 0.63</p>
        </div>
      </div>
    </div>
  );
};

// 2. Businexa AI Widget
const BusinexaWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';
  const [view, setView] = useState<'kpis' | 'summary'>('kpis');

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2 font-bold">
          <BarChart3 className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span>Businexa AI Workspace</span>
        </div>
        <div className="flex gap-1">
          {(
            [
              { id: 'kpis', label: 'Dashboards & KPIs' },
              { id: 'summary', label: 'Written Summary' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className="px-2 py-0.5 font-bold text-[10px]"
              style={{
                background: view === tab.id ? '#6FE8E0' : (isDark ? '#252525' : '#FFFFFF'),
                border: `1.5px solid ${ink}`,
                borderRadius: '4px',
                color: view === tab.id ? '#111111' : ink,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Architecture flow */}
      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
        <span
          className="px-2 py-1"
          style={{ background: isDark ? '#252525' : '#FFF', border: `2px solid ${ink}`, borderRadius: '6px' }}
        >
          PostgreSQL + Pandas
        </span>
        <ArrowRight className="w-3 h-3 shrink-0" style={{ color: mutedText }} />
        <span
          className="px-2 py-1"
          style={{ background: '#FFD84D', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}
        >
          Aggregated KPIs
        </span>
        <ArrowRight className="w-3 h-3 shrink-0" style={{ color: mutedText }} />
        <span
          className="px-2 py-1"
          style={{ background: '#6FE8E0', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}
        >
          Written Summary
        </span>
      </div>

      {view === 'kpis' ? (
        <div className="grid grid-cols-3 gap-2 text-center">
          {['Dashboards', 'KPIs', 'Small Business Metrics'].map((item) => (
            <div
              key={item}
              className="p-2 font-bold text-[10px]"
              style={{
                background: isDark ? '#252525' : '#FFFFFF',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      ) : (
        <div
          className="p-2.5 rounded-lg text-[11px] space-y-1"
          style={{
            background: isDark ? '#252525' : '#FFFFFF',
            border: `2px solid ${ink}`,
          }}
        >
          <p className="font-bold flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" style={{ color: accentIcon }} />
            Executive Summary Generation
          </p>
          <p className="text-[10px]" style={{ color: mutedText }}>
            Summaries are generated from computed KPI metrics via FastAPI without exposing underlying table records.
          </p>
        </div>
      )}

      <div
        className="p-2.5 rounded-lg text-[10px] font-bold flex items-center gap-2"
        style={{
          background: '#A8F5A2',
          border: `2px solid ${ink}`,
          color: '#111111',
        }}
      >
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>Raw data rows are never sent to the LLMs.</span>
      </div>
    </div>
  );
};

// 3. AI-Powered Salary Prediction System Widget
const SalaryPredictorWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';

  const [model, setModel] = useState<'Scikit-learn' | 'XGBoost'>('XGBoost');
  const [selectedAttr, setSelectedAttr] = useState<'Job Role' | 'Experience' | 'Skills' | 'Location'>('Job Role');

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span className="font-bold text-xs">Salary & Negotiation App</span>
        </div>
        <div className="flex gap-1 text-[10px]">
          {(['Scikit-learn', 'XGBoost'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModel(m)}
              className="px-2 py-0.5 font-bold transition"
              style={{
                background: model === m ? '#FFD84D' : (isDark ? '#252525' : '#EEE'),
                border: `1.5px solid ${ink}`,
                borderRadius: '4px',
                color: model === m ? '#111111' : ink,
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div
        className="space-y-2 p-2.5 rounded-lg"
        style={{ background: isDark ? '#252525' : '#FFF', border: `2px solid ${ink}` }}
      >
        <p className="text-[11px] font-bold flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 shrink-0" style={{ color: accentIcon }} />
          Job & Candidate Attributes
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(['Job Role', 'Experience', 'Skills', 'Location'] as const).map((attr) => (
            <button
              key={attr}
              type="button"
              onClick={() => setSelectedAttr(attr)}
              className="px-2 py-1 text-[10px] font-bold"
              style={{
                background: selectedAttr === attr ? '#6FE8E0' : (isDark ? '#333' : '#F3F3F3'),
                border: `1.5px solid ${ink}`,
                borderRadius: '4px',
                color: selectedAttr === attr ? '#111111' : ink,
              }}
            >
              {attr}
            </button>
          ))}
        </div>
      </div>

      <div
        className="p-2.5 font-bold flex items-center justify-between gap-2"
        style={{
          background: '#FFD84D',
          border: `2px solid ${ink}`,
          borderRadius: '8px',
          color: '#111111',
        }}
      >
        <div>
          <p className="text-[10px] uppercase font-bold">Output · {model}</p>
          <p className="text-xs font-black">
            Salary Estimate & Negotiation Insights ({selectedAttr})
          </p>
        </div>
        <Sparkles className="w-4 h-4 shrink-0" />
      </div>

      <div className="flex items-center justify-between text-[10px] font-bold" style={{ color: mutedText }}>
        <span>API: Flask</span>
        <span>UI: Streamlit</span>
      </div>
    </div>
  );
};

// 4. Netflix Movie Analytics Dashboard Widget
const NetflixWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';
  const [activeDim, setActiveDim] = useState<'Content Types' | 'Genres' | 'Ratings' | 'Release Years'>('Content Types');

  const dimensions: Record<
    'Content Types' | 'Genres' | 'Ratings' | 'Release Years',
    { color: string; desc: string }
  > = {
    'Content Types': {
      color: '#FFD84D',
      desc: 'Compares movies and TV shows across the catalog.',
    },
    Genres: {
      color: '#6FE8E0',
      desc: 'Breaks down genre distribution across titles.',
    },
    Ratings: {
      color: '#FFB3D1',
      desc: 'Summarizes age and content rating categories.',
    },
    'Release Years': {
      color: '#A8F5A2',
      desc: 'Tracks release volume trends over release years.',
    },
  };

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2 font-bold">
          <BarChart3 className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span>Power BI Catalog Analytics</span>
        </div>
        <span className="text-[10px] font-bold" style={{ color: mutedText }}>
          Excel · Power Query · Power BI
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(dimensions) as Array<keyof typeof dimensions>).map((dim) => {
          const isActive = activeDim === dim;
          return (
            <button
              key={dim}
              type="button"
              onClick={() => setActiveDim(dim)}
              className="p-2 text-left font-bold text-[11px] transition-all"
              style={{
                background: isActive ? dimensions[dim].color : (isDark ? '#252525' : '#FFFFFF'),
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                color: isActive ? '#111111' : ink,
                boxShadow: isActive ? `2px 2px 0px ${shadowColor}` : 'none',
              }}
            >
              {dim}
            </button>
          );
        })}
      </div>

      <div
        className="p-2.5 rounded-lg text-[11px]"
        style={{
          background: isDark ? '#252525' : '#FFFFFF',
          border: `2px solid ${ink}`,
        }}
      >
        <p className="font-bold">{activeDim}</p>
        <p className="text-[10px] mt-0.5" style={{ color: mutedText }}>
          {dimensions[activeDim].desc}
        </p>
      </div>
    </div>
  );
};

// 5. Suci Home Client Platform Widget
const SuciHomeWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';
  const [tab, setTab] = useState<'booking' | 'employee'>('booking');
  const [property, setProperty] = useState<'1BHK' | '2BHK' | '3BHK'>('2BHK');

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2 font-bold">
          <Home className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span>Suci Home Platform</span>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setTab('booking')}
            className="px-2 py-0.5 font-bold text-[10px]"
            style={{
              background: tab === 'booking' ? '#6FE8E0' : (isDark ? '#252525' : '#FFFFFF'),
              border: `1.5px solid ${ink}`,
              borderRadius: '4px',
              color: tab === 'booking' ? '#111111' : ink,
            }}
          >
            Booking
          </button>
          <button
            type="button"
            onClick={() => setTab('employee')}
            className="px-2 py-0.5 font-bold text-[10px]"
            style={{
              background: tab === 'employee' ? '#FFD84D' : (isDark ? '#252525' : '#FFFFFF'),
              border: `1.5px solid ${ink}`,
              borderRadius: '4px',
              color: tab === 'employee' ? '#111111' : ink,
            }}
          >
            Employee Portal
          </button>
        </div>
      </div>

      {tab === 'booking' ? (
        <div className="space-y-2.5">
          <div
            className="p-2.5 rounded-lg space-y-2"
            style={{ background: isDark ? '#252525' : '#FFFFFF', border: `2px solid ${ink}` }}
          >
            <p className="text-[10px] font-bold uppercase" style={{ color: mutedText }}>
              Property Type
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['1BHK', '2BHK', '3BHK'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProperty(p)}
                  className="py-1.5 font-bold text-[11px]"
                  style={{
                    background: property === p ? '#6FE8E0' : (isDark ? '#333' : '#F3F3F3'),
                    border: `1.5px solid ${ink}`,
                    borderRadius: '6px',
                    color: property === p ? '#111111' : ink,
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
            <div
              className="p-2 flex items-center gap-1.5"
              style={{ background: '#FFD84D', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}
            >
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Service Selection</span>
            </div>
            <div
              className="p-2 flex items-center gap-1.5"
              style={{ background: '#A8F5A2', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Time Slots ({property})</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
          {[
            { label: 'Registration', icon: <UserCheck className="w-3.5 h-3.5 shrink-0" />, color: '#6FE8E0' },
            { label: 'Document Upload', icon: <FileText className="w-3.5 h-3.5 shrink-0" />, color: '#FFD84D' },
            { label: 'Admin Dashboard', icon: <BarChart3 className="w-3.5 h-3.5 shrink-0" />, color: '#A8F5A2' },
            { label: 'Cleaner PIN Login', icon: <Lock className="w-3.5 h-3.5 shrink-0" />, color: '#FFB3D1' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-2.5 flex items-center gap-1.5"
              style={{
                background: item.color,
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                color: '#111111',
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 6. Hasta Rekha Astrology Consultation Widget
const AstrologyWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentIcon = isDark ? '#6FE8E0' : '#0F766E';
  const mutedText = isDark ? '#D4D4D4' : '#333333';
  const [lang, setLang] = useState<'en' | 'te'>('en');

  const copy = {
    en: {
      title: 'Astrology Consultation',
      slot: 'Select Consultation Slot',
      followup: 'WhatsApp follow-up for each booking',
    },
    te: {
      title: 'జ్యోతిష్య సంప్రదింపు',
      slot: 'సమయం (Slot) ఎంచుకోండి',
      followup: 'ప్రతి బుకింగ్‌కు WhatsApp ఫాలో-అప్',
    },
  };

  return (
    <div
      className="w-full p-3.5 sm:p-4 font-poppins text-xs space-y-2.5"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        style={{ borderColor: isDark ? '#333' : '#DDD' }}
      >
        <div className="flex items-center gap-2 font-bold">
          <Languages className="w-4 h-4 shrink-0" style={{ color: accentIcon }} />
          <span>Bilingual Booking</span>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setLang('en')}
            className="px-2 py-0.5 font-bold text-[10px]"
            style={{
              background: lang === 'en' ? '#FFD84D' : (isDark ? '#252525' : '#FFFFFF'),
              border: `1.5px solid ${ink}`,
              borderRadius: '4px',
              color: lang === 'en' ? '#111111' : ink,
            }}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('te')}
            className="px-2 py-0.5 font-bold text-[10px]"
            style={{
              background: lang === 'te' ? '#6FE8E0' : (isDark ? '#252525' : '#FFFFFF'),
              border: `1.5px solid ${ink}`,
              borderRadius: '4px',
              color: lang === 'te' ? '#111111' : ink,
            }}
          >
            తెలుగు
          </button>
        </div>
      </div>

      <div
        className="p-2.5 rounded-lg space-y-1.5"
        style={{ background: isDark ? '#252525' : '#FFFFFF', border: `2px solid ${ink}` }}
      >
        <p className="font-black text-xs">{copy[lang].title}</p>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
          <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: accentIcon }} />
          <span>{copy[lang].slot}</span>
        </div>
      </div>

      <div
        className="p-2.5 rounded-lg text-[10px] font-bold flex items-center gap-2"
        style={{
          background: '#A8F5A2',
          border: `2px solid ${ink}`,
          color: '#111111',
        }}
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>{copy[lang].followup}</span>
      </div>

      <div className="flex items-center justify-between text-[10px] font-bold" style={{ color: mutedText }}>
        <span>Auth: Clerk</span>
        <span>DB: Neon PostgreSQL</span>
      </div>
    </div>
  );
};
