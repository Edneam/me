import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface RadarDatum {
  subject: string;
  A: number;
  fullMark: number;
}

interface RadarTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: RadarTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border p-2 rounded shadow-md text-sm text-popover-foreground">
        <p className="font-semibold">{label}</p>
        <p>Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export const SkillsRadar = ({ data }: { data: RadarDatum[] }) => (
  <ResponsiveContainer width="100%" height="100%">
    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
      <PolarGrid stroke="rgba(255,255,255,0.1)" />
      <PolarAngleAxis
        dataKey="subject"
        tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 10 }}
      />
      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
      <Radar
        name="Skill Level"
        dataKey="A"
        stroke="hsl(var(--primary))"
        fill="hsl(var(--primary))"
        fillOpacity={0.3}
      />
      <Tooltip content={<CustomTooltip />} />
    </RadarChart>
  </ResponsiveContainer>
);
