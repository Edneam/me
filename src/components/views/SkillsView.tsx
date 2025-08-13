import { useState } from 'react';
import { ShieldCheck, CodeXml, Briefcase, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
  level: number; // Kept for potential future use, but not displayed as a bar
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
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
  };

  const handleBack = () => {
    setSelectedCategory(null);
  };

  const renderGridView = () => (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Core Competencies</h2>
        <p className="text-muted-foreground">Select a category to view skills.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {Object.keys(skills).map((category) => {
          const Icon = categoryIcons[category] || Briefcase;
          return (
            <button
              key={category}
              onClick={() => handleSelectCategory(category)}
              className="group flex items-center gap-4 rounded-lg border border-border bg-card/50 p-4 text-left transition-all hover:bg-white/10 hover:border-primary/50"
            >
              <div className="rounded-md bg-blue-500/20 p-2 shrink-0">
                <Icon className="h-6 w-6 text-blue-300" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground">{category}</h3>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderDetailView = () => {
    if (!selectedCategory) return null;
    const categorySkills = skills[selectedCategory];
    const Icon = categoryIcons[selectedCategory] || Briefcase;

    return (
      <div className="p-8 animate-fade-in">
        <div className="mb-8">
          <Button variant="ghost" size="sm" onClick={handleBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Button>
          <div className="flex items-center gap-4">
            <div className="rounded-md bg-blue-500/20 p-2">
                <Icon className="h-6 w-6 text-blue-300" />
            </div>
            <h2 className="text-2xl font-bold">{selectedCategory}</h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {categorySkills.map((skill) => (
            <Badge key={skill.name} variant="secondary" className="px-4 py-2 text-base transition-colors hover:bg-primary hover:text-primary-foreground cursor-default">
              {skill.name}
            </Badge>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full w-full overflow-y-auto">
      {selectedCategory ? renderDetailView() : renderGridView()}
    </div>
  );
};