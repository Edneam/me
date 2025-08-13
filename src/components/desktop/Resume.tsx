import React from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export const Resume: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto text-foreground flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">My Resume</h2>
      <p className="text-muted-foreground mb-6 text-center">
        You can view or download my full resume by clicking the button below.
      </p>
      <Button asChild>
        <a href="/resume.pdf" download="My_Resume.pdf">
          <Download className="mr-2 h-4 w-4" />
          Download Resume
        </a>
      </Button>
    </div>
  );
};