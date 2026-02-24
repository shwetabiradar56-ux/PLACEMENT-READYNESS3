import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { subject: 'DSA', A: 75, fullMark: 100 },
  { subject: 'System Design', A: 60, fullMark: 100 },
  { subject: 'Communication', A: 80, fullMark: 100 },
  { subject: 'Resume', A: 85, fullMark: 100 },
  { subject: 'Aptitude', A: 70, fullMark: 100 },
];

// Custom tick component to show skill name and value
const CustomTick = ({ payload, x, y, textAnchor }) => {
  const skill = data.find(d => d.subject === payload.value);
  const value = skill ? skill.A : 0;
  
  return (
    <g transform={`translate(${x},${y})`}>
      <text 
        x={0} 
        y={0} 
        dy={-8} 
        textAnchor={textAnchor} 
        fill="#374151" 
        fontSize={12}
        fontWeight={500}
      >
        {payload.value}
      </text>
      <text 
        x={0} 
        y={0} 
        dy={8} 
        textAnchor={textAnchor} 
        fill="hsl(245, 58%, 51%)" 
        fontSize={11}
        fontWeight={600}
      >
        {value}
      </text>
    </g>
  );
};

function SkillRadarChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" tick={<CustomTick />} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Skills"
            dataKey="A"
            stroke="hsl(245, 58%, 51%)"
            strokeWidth={2}
            fill="hsl(245, 58%, 51%)"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SkillRadarChart;
