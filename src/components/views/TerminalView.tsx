import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
  level: number;
}

interface SkillsData {
  [category: string]: Skill[];
}

interface TerminalViewProps {
  skills: SkillsData;
}

const PROMPT = "guest@portfolio:~$";
const COMMAND = "./list-skills.sh";

const renderLevelBar = (level: number) => {
  const filled = Math.round(level / 10);
  const empty = 10 - filled;
  return `[${'■'.repeat(filled)}${' '.repeat(empty)}]`;
};

export const TerminalView = ({ skills }: TerminalViewProps) => {
  const [lines, setLines] = useState<{ text: string; isCommand?: boolean; isPrompt?: boolean }[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const outputLines: { text: string; isCommand?: boolean; isPrompt?: boolean }[] = [];
    outputLines.push({ text: PROMPT, isPrompt: true });
    outputLines.push({ text: COMMAND, isCommand: true });

    Object.entries(skills).forEach(([category, skillList]) => {
      outputLines.push({ text: `\n<span class="text-cyan-400">## ${category}</span>` });
      skillList.forEach(skill => {
        const levelBar = renderLevelBar(skill.level);
        outputLines.push({ text: `${levelBar} ${skill.name}` });
      });
    });
    outputLines.push({ text: `\n${PROMPT}`, isPrompt: true });

    let currentLineIndex = 0;
    let currentCharIndex = 0;

    const type = () => {
      if (currentLineIndex >= outputLines.length) {
        setIsComplete(true);
        return;
      }

      const currentLine = outputLines[currentLineIndex];

      if (currentCharIndex === 0) {
        // Add a new line object to the state
        setLines(prev => [...prev, { text: '', isCommand: currentLine.isCommand, isPrompt: currentLine.isPrompt }]);
      }

      if (currentCharIndex < currentLine.text.length) {
        setLines(prev => {
          const newLines = [...prev];
          newLines[currentLineIndex].text += currentLine.text[currentCharIndex];
          return newLines;
        });
        currentCharIndex++;
        setTimeout(type, currentLine.isCommand ? 30 : 5);
      } else {
        currentLineIndex++;
        currentCharIndex = 0;
        setTimeout(type, currentLine.isCommand ? 500 : 50);
      }
    };

    type();
  }, [skills]);

  return (
    <div className="bg-[#1E1E1E] text-white font-mono p-4 h-full overflow-y-auto text-sm leading-relaxed">
      {lines.map((line, i) => (
        <div key={i} className="flex items-center">
          {line.isPrompt && <span className="text-green-400">{line.text}</span>}
          {!line.isPrompt && <span dangerouslySetInnerHTML={{ __html: line.text }} />}
          {i === lines.length - 1 && isComplete && (
            <span className="bg-green-400 w-2 h-4 animate-pulse ml-1"></span>
          )}
        </div>
      ))}
    </div>
  );
};