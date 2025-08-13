"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface SpotlightCommand {
  id: string;
  name: string;
  action: () => void;
}

interface SpotlightProps extends React.ComponentProps<typeof Dialog> {
  commands: SpotlightCommand[];
}

export const Spotlight = ({ commands, ...props }: SpotlightProps) => {
  const [inputValue, setInputValue] = React.useState('');
  const [suggestion, setSuggestion] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Reset state when dialog opens/closes
  React.useEffect(() => {
    if (props.open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setInputValue('');
      setSuggestion('');
    }
  }, [props.open]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value) {
      const match = commands.find(cmd =>
        cmd.name.toLowerCase().startsWith(value.toLowerCase())
      );
      if (match && match.name.toLowerCase() !== value.toLowerCase()) {
        setSuggestion(match.name);
      } else {
        setSuggestion('');
      }
    } else {
      setSuggestion('');
    }
  };

  const runCommand = (commandName: string) => {
    const match = commands.find(cmd => cmd.name.toLowerCase() === commandName.toLowerCase());
    if (match) {
      match.action();
      if (props.onOpenChange) {
        props.onOpenChange(false);
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Tab' || e.key === 'ArrowRight') && suggestion) {
      e.preventDefault();
      setInputValue(suggestion);
      setSuggestion('');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const commandToRun = suggestion || inputValue;
      if (commandToRun) {
        runCommand(commandToRun);
      }
    }
  };

  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 shadow-2xl bg-black/20 backdrop-blur-2xl border-white/10 rounded-xl max-w-2xl">
        <div className="relative">
          <div className="flex items-center px-3">
            <Search className="mr-2 h-5 w-5 shrink-0 opacity-50" />
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          {suggestion && inputValue && (
            <div className="pointer-events-none absolute inset-0 flex items-center px-3">
              <Search className="mr-2 h-5 w-5 shrink-0 opacity-0" />
              <span className="text-transparent text-sm">{inputValue}</span>
              <span className="text-muted-foreground/50 text-sm">{suggestion.substring(inputValue.length)}</span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};