import React, { useState, useEffect, useRef } from 'react';

interface CommandItem {
  id: string;
  name: string;
}

interface FinderCommandProps {
  items: CommandItem[];
  onViewChange: (id: string) => void;
  initialViewId: string;
}

export const FinderCommand = ({ items, onViewChange, initialViewId }: FinderCommandProps) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const initialItem = items.find(item => item.id === initialViewId);
    if (initialItem) {
      setInputValue(initialItem.name);
    }
  }, [initialViewId, items]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value) {
      const match = items.find(item =>
        item.name.toLowerCase().startsWith(value.toLowerCase())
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const completeSuggestion = () => {
        const matchedItem = items.find(item => item.name.toLowerCase() === suggestion.toLowerCase());
        if (matchedItem) {
            setInputValue(suggestion);
            onViewChange(matchedItem.id);
            setSuggestion('');
        }
    }

    if ((e.key === 'Tab' || e.key === 'ArrowRight') && suggestion) {
      e.preventDefault();
      completeSuggestion();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (suggestion) {
        completeSuggestion();
      } else {
        const match = items.find(item =>
          item.name.toLowerCase() === inputValue.toLowerCase()
        );
        if (match) {
          onViewChange(match.id);
        }
      }
    }
  };

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Go to..."
        className="w-full bg-transparent border-none px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      {suggestion && inputValue && (
        <div className="pointer-events-none absolute inset-y-0 left-0 px-3 py-2 text-sm">
          <span className="text-transparent">{inputValue}</span>
          <span className="text-muted-foreground/50">{suggestion.substring(inputValue.length)}</span>
        </div>
      )}
    </div>
  );
};