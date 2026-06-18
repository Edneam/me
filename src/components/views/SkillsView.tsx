import { lazy, Suspense } from 'react';
import { ShieldCheck, CodeXml, Briefcase, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { skillsData as defaultSkillsData } from '@/config/content';

// Lazy-load the radar chart (recharts is ~80KB gzipped). Renders only when Skills tab opens.
const SkillsRadar = lazy(() =>
  import('./SkillsRadar').then(m => ({ default: m.SkillsRadar }))
);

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
  const flatSkills = Object.values(skills).flat().map(skill => ({
    subject: skill.name,
    A: skill.level,
    fullMark: 100
  }));

  return (
    <div className="h-full w-full overflow-y-auto p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Skills & Expertise</h2>
        <p className="text-muted-foreground">A visual representation of my technical capabilities.</p>
      </div>

      <div className="w-full h-[300px] mb-8 bg-black/20 rounded-lg border border-white/5 mx-auto">
        <Suspense
          fallback={
            <div className="h-full w-full flex items-center justify-center text-white/30">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          }
        >
          <SkillsRadar data={flatSkills} />
        </Suspense>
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
