import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ScatterChart, Scatter, LineChart, Line, ZAxis } from 'recharts';
import { Terminal, Cpu, Database, Sparkles, RefreshCw, CheckCircle, Sliders } from 'lucide-react';

interface WidgetProps {
  type: 'ems' | 'salary' | 'netflix' | 'rag';
}

export const ProjectWidget: React.FC<WidgetProps> = ({ type }) => {
  if (type === 'ems') {
    return <EMSWidget />;
  }
  if (type === 'salary') {
    return <SalaryPredictorWidget />;
  }
  if (type === 'netflix') {
    return <NetflixWidget />;
  }
  if (type === 'rag') {
    return <RAGWidget />;
  }
  return null;
};

// 1. Suci Home EMS Interactive Dashboard Widget
const EMSWidget: React.FC = () => {
  const [deptFilter, setDeptFilter] = useState<'All' | 'Engineering' | 'Operations' | 'Sales'>('All');

  const data = [
    { department: 'Eng', active: 42, present: 40, leave: 2 },
    { department: 'Ops', active: 28, present: 27, leave: 1 },
    { department: 'Sales', active: 35, present: 32, leave: 3 },
    { department: 'HR', active: 12, present: 11, leave: 1 },
  ];

  return (
    <div className="w-full bg-[#080B0F]/80 backdrop-blur border border-[#7DF9FF]/20 rounded-2xl p-4 sm:p-5 font-mono text-xs text-gray-300">
      {/* Code Editor Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-gray-400 text-[11px] ml-2">suci_ems_dashboard.tsx</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md text-[10px]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>PostgreSQL Connected</span>
        </div>
      </div>

      {/* Interactive Controls & Metrics */}
      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
          <p className="text-gray-400 text-[10px]">Total Staff</p>
          <p className="text-sm font-bold text-white">117</p>
        </div>
        <div className="bg-[#7DF9FF]/10 p-2 rounded-lg border border-[#7DF9FF]/30">
          <p className="text-[#7DF9FF] text-[10px]">Present Today</p>
          <p className="text-sm font-bold text-[#7DF9FF]">110 (94%)</p>
        </div>
        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
          <p className="text-gray-400 text-[10px]">On Leave</p>
          <p className="text-sm font-bold text-amber-400">7</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="h-40 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="department" stroke="#6B7280" fontSize={10} tickLine={false} />
            <YAxis stroke="#6B7280" fontSize={10} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0D1218', border: '1px solid #7DF9FF33', borderRadius: '8px', fontSize: '11px' }}
            />
            <Bar dataKey="present" fill="#7DF9FF" radius={[4, 4, 0, 0]} name="Present" />
            <Bar dataKey="leave" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Leave" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 2. Interactive AI Salary Predictor ML Simulator Widget
const SalaryPredictorWidget: React.FC = () => {
  const [expYears, setExpYears] = useState<number>(3.5);
  const [role, setRole] = useState<'Junior' | 'Mid' | 'Senior'>('Mid');

  const baseSalary = role === 'Junior' ? 4.5 : role === 'Mid' ? 8.5 : 14;
  const calculatedSalary = (baseSalary + expYears * 1.85).toFixed(2);

  // Scatter plot data with regression line
  const scatterData = [
    { years: 1, salary: 5.2 },
    { years: 2, salary: 7.1 },
    { years: 3, salary: 9.4 },
    { years: 4, salary: 11.8 },
    { years: 5, salary: 14.2 },
    { years: expYears, salary: parseFloat(calculatedSalary) },
  ];

  return (
    <div className="w-full bg-[#080B0F]/80 backdrop-blur border border-[#C471ED]/30 rounded-2xl p-4 sm:p-5 font-mono text-xs text-gray-300 space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#C471ED]" />
          <span className="text-white font-semibold text-xs">ML Inference Engine (Scikit-Learn)</span>
        </div>
        <span className="bg-[#C471ED]/20 text-[#C471ED] text-[10px] px-2 py-0.5 rounded border border-[#C471ED]/40">
          R² = 0.894
        </span>
      </div>

      {/* Interactive Controls */}
      <div className="space-y-2 bg-white/5 p-3 rounded-xl border border-white/5">
        <div className="flex items-center justify-between">
          <label className="text-gray-300 text-[11px] flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#FF6B9D]" /> Experience: <span className="text-white font-bold">{expYears} Yrs</span>
          </label>
          <div className="flex gap-1 text-[10px]">
            {(['Junior', 'Mid', 'Senior'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-2 py-0.5 rounded transition ${
                  role === r ? 'bg-[#FF6B9D] text-white' : 'bg-white/10 text-gray-400 hover:text-white'
                }`}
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
          className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#FF6B9D]"
        />
      </div>

      {/* Result Display */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-[#FF6B9D]/20 via-[#C471ED]/20 to-[#12D8FA]/20 border border-[#C471ED]/40 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-gray-300 uppercase tracking-wider">Predicted Compensation</p>
          <p className="text-lg font-bold text-white">₹{calculatedSalary} LPA</p>
        </div>
        <Sparkles className="w-5 h-5 text-[#12D8FA] animate-pulse" />
      </div>

      {/* Regression Curve */}
      <div className="h-28 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <XAxis dataKey="years" stroke="#6B7280" fontSize={10} unit="y" />
            <YAxis dataKey="salary" stroke="#6B7280" fontSize={10} unit="L" />
            <Tooltip contentStyle={{ background: '#0D1218', border: '1px solid #C471ED' }} />
            <Scatter data={scatterData} fill="#12D8FA" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 3. Netflix Analytics & Genre Distribution Donut Widget
const NetflixWidget: React.FC = () => {
  const genreData = [
    { name: 'Dramas', value: 38, color: '#E50914' },
    { name: 'Comedies', value: 25, color: '#F59E0B' },
    { name: 'Action', value: 18, color: '#3B82F6' },
    { name: 'Documentaries', value: 12, color: '#10B981' },
    { name: 'Sci-Fi', value: 7, color: '#8B5CF6' },
  ];

  return (
    <div className="w-full bg-[#080B0F]/80 backdrop-blur border border-red-500/20 rounded-2xl p-4 sm:p-5 font-mono text-xs text-gray-300">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
          <span className="text-white font-bold text-xs">Power BI Catalog Analytics</span>
        </div>
        <span className="text-gray-400 text-[10px]">8,807 Titles Indexed</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={genreData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={50}
                paddingAngle={4}
                dataKey="value"
              >
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0D1218', border: '1px solid #E50914' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-1.5 text-[10px]">
          {genreData.map((g) => (
            <div key={g.name} className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: g.color }} />
                {g.name}
              </span>
              <span className="font-bold text-white">{g.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. RAG Document Summarization Pipeline Widget
const RAGWidget: React.FC = () => {
  const [step, setStep] = useState<number>(2);

  const steps = [
    { title: '1. Chunk & Embed', desc: 'ADA-002 Vector Embedding' },
    { title: '2. Vector Search', desc: 'Cosine Similarity Index' },
    { title: '3. LLM Synthesis', desc: 'Firebase Stream Summary' },
  ];

  return (
    <div className="w-full bg-[#080B0F]/80 backdrop-blur border border-[#7DF9FF]/20 rounded-2xl p-4 sm:p-5 font-mono text-xs text-gray-300 space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#7DF9FF]" />
          <span className="text-white font-semibold text-xs">LangChain Vector Pipeline</span>
        </div>
        <button
          onClick={() => setStep((s) => (s % 3) + 1)}
          className="flex items-center gap-1 text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-[#7DF9FF]"
        >
          <RefreshCw className="w-3 h-3" /> Step Pipeline
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {steps.map((s, idx) => {
          const isActive = step === idx + 1;
          return (
            <div
              key={idx}
              className={`p-2.5 rounded-xl border transition-all duration-300 ${
                isActive
                  ? 'bg-[#7DF9FF]/15 border-[#7DF9FF] text-white shadow-[0_0_12px_rgba(125,249,255,0.3)]'
                  : 'bg-white/5 border-white/5 text-gray-400'
              }`}
            >
              <p className="font-bold text-[11px]">{s.title}</p>
              <p className="text-[9px] mt-0.5 opacity-80">{s.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] space-y-1">
        <div className="flex items-center gap-2 text-emerald-400">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>Status: Query "Key takeaways from PDF" evaluated in 142ms</span>
        </div>
        <p className="text-gray-400 text-[10px]">
          Vector store returned top-3 context matches with cosine score &gt; 0.88.
        </p>
      </div>
    </div>
  );
};
