import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ScatterChart, Scatter } from 'recharts';
import { Cpu, Database, Sparkles, RefreshCw, CheckCircle, Sliders } from 'lucide-react';

export interface WidgetProps {
  type: 'ems' | 'salary' | 'netflix' | 'rag';
  isDark?: boolean;
}

export const ProjectWidget: React.FC<WidgetProps> = ({ type, isDark = false }) => {
  if (type === 'ems') {
    return <EMSWidget isDark={isDark} />;
  }
  if (type === 'salary') {
    return <SalaryPredictorWidget isDark={isDark} />;
  }
  if (type === 'netflix') {
    return <NetflixWidget isDark={isDark} />;
  }
  if (type === 'rag') {
    return <RAGWidget isDark={isDark} />;
  }
  return null;
};

// 1. Suci Home EMS Interactive Dashboard Widget
const EMSWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const data = [
    { department: 'Eng', active: 42, present: 40, leave: 2 },
    { department: 'Ops', active: 28, present: 27, leave: 1 },
    { department: 'Sales', active: 35, present: 32, leave: 3 },
    { department: 'HR', active: 12, present: 11, leave: 1 },
  ];

  return (
    <div
      className="w-full p-4 font-poppins text-xs"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div className="flex items-center justify-between border-b pb-3 mb-4" style={{ borderColor: isDark ? '#333' : '#DDD' }}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="font-bold text-[11px]">suci_ems_dashboard.tsx</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 font-bold text-[10px]" style={{ background: '#A8F5A2', border: `1px solid ${ink}`, borderRadius: '4px', color: '#111111' }}>
          <span className="w-2 h-2 rounded-full bg-green-700 animate-pulse" />
          <span>PostgreSQL Live</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="p-2 font-bold" style={{ background: isDark ? '#252525' : '#FFF', border: `2px solid ${ink}`, borderRadius: '6px' }}>
          <p className="text-[10px] opacity-70">Total Staff</p>
          <p className="text-sm font-black">117</p>
        </div>
        <div className="p-2 font-bold" style={{ background: '#6FE8E0', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}>
          <p className="text-[10px] opacity-80">Present</p>
          <p className="text-sm font-black">110 (94%)</p>
        </div>
        <div className="p-2 font-bold" style={{ background: '#FFD84D', border: `2px solid ${ink}`, borderRadius: '6px', color: '#111111' }}>
          <p className="text-[10px] opacity-80">On Leave</p>
          <p className="text-sm font-black">7</p>
        </div>
      </div>

      <div className="h-36 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="department" stroke={ink} fontSize={10} tickLine={false} />
            <YAxis stroke={ink} fontSize={10} tickLine={false} />
            <Tooltip
              contentStyle={{ background: isDark ? '#111' : '#FFF', border: `2px solid ${ink}`, borderRadius: '6px', fontSize: '11px', color: ink }}
            />
            <Bar dataKey="present" fill="#6FE8E0" radius={[4, 4, 0, 0]} name="Present" />
            <Bar dataKey="leave" fill="#FFD84D" radius={[4, 4, 0, 0]} name="Leave" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 2. Interactive AI Salary Predictor ML Simulator Widget
const SalaryPredictorWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const [expYears, setExpYears] = useState<number>(3.5);
  const [role, setRole] = useState<'Junior' | 'Mid' | 'Senior'>('Mid');

  const baseSalary = role === 'Junior' ? 4.5 : role === 'Mid' ? 8.5 : 14;
  const calculatedSalary = (baseSalary + expYears * 1.85).toFixed(2);

  const scatterData = [
    { years: 1, salary: 5.2 },
    { years: 2, salary: 7.1 },
    { years: 3, salary: 9.4 },
    { years: 4, salary: 11.8 },
    { years: 5, salary: 14.2 },
    { years: expYears, salary: parseFloat(calculatedSalary) },
  ];

  return (
    <div
      className="w-full p-4 font-poppins text-xs space-y-3"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: isDark ? '#333' : '#DDD' }}>
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4" style={{ color: '#6FE8E0' }} />
          <span className="font-bold text-xs">ML Inference Engine</span>
        </div>
        <span className="font-bold text-[10px] px-2 py-0.5" style={{ background: '#FFD84D', border: `1.5px solid ${ink}`, borderRadius: '4px', color: '#111111' }}>
          R² = 0.894
        </span>
      </div>

      <div className="space-y-2 p-2.5 rounded-lg" style={{ background: isDark ? '#252525' : '#FFF', border: `2px solid ${ink}` }}>
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" style={{ color: '#6FE8E0' }} /> Exp: <span className="font-black">{expYears} Yrs</span>
          </label>
          <div className="flex gap-1 text-[10px]">
            {(['Junior', 'Mid', 'Senior'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className="px-2 py-0.5 font-bold transition"
                style={{
                  background: role === r ? '#6FE8E0' : (isDark ? '#333' : '#EEE'),
                  border: `1.5px solid ${ink}`,
                  borderRadius: '4px',
                  color: '#111111',
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <input
          type="range"
          min="0.5"
          max="10"
          step="0.5"
          value={expYears}
          onChange={(e) => setExpYears(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[#6FE8E0]"
        />
      </div>

      <div className="p-3 font-bold flex items-center justify-between" style={{ background: '#FFD84D', border: `2px solid ${ink}`, borderRadius: '8px', color: '#111111' }}>
        <div>
          <p className="text-[10px] uppercase font-bold">Predicted Compensation</p>
          <p className="text-base font-black">₹{calculatedSalary} LPA</p>
        </div>
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>

      <div className="h-24 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <XAxis dataKey="years" stroke={ink} fontSize={10} unit="y" />
            <YAxis dataKey="salary" stroke={ink} fontSize={10} unit="L" />
            <Tooltip contentStyle={{ background: isDark ? '#111' : '#FFF', border: `2px solid ${ink}`, borderRadius: '6px', color: ink }} />
            <Scatter data={scatterData} fill="#6FE8E0" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 3. Netflix Analytics & Genre Distribution Donut Widget
const NetflixWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const genreData = [
    { name: 'Dramas', value: 38, color: '#FFD84D' },
    { name: 'Comedies', value: 25, color: '#6FE8E0' },
    { name: 'Action', value: 18, color: '#FFB3D1' },
    { name: 'Documentaries', value: 12, color: '#A8F5A2' },
    { name: 'Sci-Fi', value: 7, color: '#D2B4DE' },
  ];

  return (
    <div
      className="w-full p-4 font-poppins text-xs"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div className="flex items-center justify-between border-b pb-2 mb-3" style={{ borderColor: isDark ? '#333' : '#DDD' }}>
        <div className="flex items-center gap-2 font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
          <span>Power BI Catalog Analytics</span>
        </div>
        <span className="text-[10px] font-semibold opacity-70">8,807 Titles</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={genreData}
                cx="50%"
                cy="50%"
                innerRadius={28}
                outerRadius={48}
                paddingAngle={4}
                dataKey="value"
                stroke={ink}
                strokeWidth={1.5}
              >
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: isDark ? '#111' : '#FFF', border: `2px solid ${ink}`, borderRadius: '6px', color: ink }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-1.5 text-[10px] font-bold">
          {genreData.map((g) => (
            <div key={g.name} className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border" style={{ backgroundColor: g.color, borderColor: ink }} />
                {g.name}
              </span>
              <span>{g.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. RAG Document Summarization Pipeline Widget
const RAGWidget: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const [step, setStep] = useState<number>(2);

  const steps = [
    { title: '1. Chunk & Embed', desc: 'Vector Embedding' },
    { title: '2. Vector Search', desc: 'Cosine Index' },
    { title: '3. LLM Synthesis', desc: 'Summary Stream' },
  ];

  return (
    <div
      className="w-full p-4 font-poppins text-xs space-y-3"
      style={{
        background: isDark ? '#1A1A1A' : '#F9F9F9',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: ink,
      }}
    >
      <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: isDark ? '#333' : '#DDD' }}>
        <div className="flex items-center gap-2 font-bold">
          <Database className="w-4 h-4" style={{ color: '#6FE8E0' }} />
          <span>LangChain Vector Pipeline</span>
        </div>
        <button
          onClick={() => setStep((s) => (s % 3) + 1)}
          className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 btn-press"
          style={{ background: '#FFD84D', border: `1.5px solid ${ink}`, borderRadius: '4px', color: '#111111' }}
        >
          <RefreshCw className="w-3 h-3" /> Step
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-bold">
        {steps.map((s, idx) => {
          const isActive = step === idx + 1;
          return (
            <div
              key={idx}
              className="p-2 rounded-lg transition-all"
              style={{
                background: isActive ? '#6FE8E0' : (isDark ? '#252525' : '#FFF'),
                border: `2px solid ${ink}`,
                color: '#111111',
                boxShadow: isActive ? `3px 3px 0px ${shadowColor}` : 'none',
              }}
            >
              <p className="text-[10px] font-black">{s.title}</p>
              <p className="text-[8px] opacity-80">{s.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="p-2.5 rounded-lg text-[10px] font-bold space-y-1" style={{ background: '#A8F5A2', border: `2px solid ${ink}`, color: '#111111' }}>
        <div className="flex items-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Query evaluated in 142ms</span>
        </div>
        <p className="text-[9px] opacity-80 font-normal">
          Top-3 context matches retrieved with cosine score &gt; 0.88.
        </p>
      </div>
    </div>
  );
};
