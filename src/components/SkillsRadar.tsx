import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export const SkillsRadarChart: React.FC = () => {
  const data = [
    { subject: 'Full-Stack', A: 90, fullMark: 100 },
    { subject: 'AI & ML', A: 85, fullMark: 100 },
    { subject: 'Data Analytics', A: 92, fullMark: 100 },
    { subject: 'SQL & DBs', A: 88, fullMark: 100 },
    { subject: 'Tools & Workflow', A: 85, fullMark: 100 },
    { subject: 'Problem Solving', A: 90, fullMark: 100 },
  ];

  return (
    <div className="w-full h-80 sm:h-96 glass-panel border border-[#7DF9FF]/20 rounded-3xl p-4 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="rgba(125,249,255,0.15)" />
          <PolarAngleAxis dataKey="subject" stroke="#B8C4D9" fontSize={12} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.2)" />
          <Radar
            name="Skill Proficiency"
            dataKey="A"
            stroke="#7DF9FF"
            fill="#7DF9FF"
            fillOpacity={0.25}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
