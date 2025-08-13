import React from 'react';
import { Trash2 } from 'lucide-react';

export const Trash: React.FC = () => {
  return (
    <div className="p-6 h-full flex flex-col items-center justify-center text-muted-foreground">
      <Trash2 size={48} className="mb-4" />
      <h2 className="text-xl font-semibold">Trash is empty</h2>
      <p>Items moved to the trash will appear here.</p>
    </div>
  );
};