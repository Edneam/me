import { ShieldCheck, CodeXml, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Skill {
  name: string;
  level: number;
}

interface SkillsData {
  [category: string]: Skill[];
}

interface SkillsViewProps {
  skills: SkillsData;
}

const categoryIcons: { [key: string]: React.ElementType } = {
  "Cybersecurity": ShieldCheck,
  "Software & Systems": CodeXml,
  "Professional Skills": Briefcase,
};

export const SkillsView = ({ skills }: SkillsViewProps) => {
  return (
    <div className="h-full w-full overflow-y-auto p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Skills & Expertise</h2>
        <p className="text-muted-foreground">A summary of my technical and professional capabilities.</p>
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
                    className="px-4 py-2 text-base transition-colors hover:bg-primary hover:text-primary-foreground cursor-default"
                  >
                    {skill.name}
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