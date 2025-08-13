import { TerminalView } from '@/components/TerminalView';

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

export const SkillsView = ({ skills }: SkillsViewProps) => {
  return (
    <div className="h-full w-full bg-[#1E1E1E]">
      <TerminalView skills={skills} />
    </div>
  );
};