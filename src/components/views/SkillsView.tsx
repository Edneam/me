import { ShieldCheck, CodeXml, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { skillsData as defaultSkillsData } from '@/config/content';

interface Skill {
  name: string;
  level: number;
}

interface SkillsData {
  [category: string]: Skill[];
}

interface SkillsViewProps {
  skills?: SkillsData;
}

const categoryIcons: { [key: string]: React.ElementType } = {
  "Cybersecurity": ShieldCheck,
  "Software & Systems": CodeXml,
  "Professional Skills": Briefcase,
};

export const SkillsView = ({ skills = defaultSkillsData }: SkillsViewProps) => {
  // Flatten data for the radar chart
  const flatSkills = Object.values(skills).flat().map(skill => ({
    subject: skill.name,
    A: skill.level,
    fullMark: 100
  }));

  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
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

  return (
    <div className="h-full w-full overflow-y-auto p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Skills & Expertise</h2>
        <p className="text-muted-foreground">A visual representation of my technical capabilities.</p>
      </div>

      <div className="w-full h-[300px] mb-8 bg-black/20 rounded-lg border border-white/5 mx-auto">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={flatSkills}>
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
      </div>

      <div className="space-y-8">
        {Object.entries(skills).map(([category, skillList]) => {
          const Icon = categoryIcons[category] || Briefcase;
          return (
            <section key={category}>
              <div className="flex items-center gap-3 mb-4">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-foreground">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {skillList.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="secondary"
                    className="px-4 py-2 text-base transition-colors hover:bg-primary hover:text-primary-foreground cursor-default flex justify-between gap-2"
                  >
                    <span>{skill.name}</span>
                    <span className="text-xs opacity-60 text-muted-foreground group-hover:text-primary-foreground">{skill.level}%</span>
                  </Badge>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
