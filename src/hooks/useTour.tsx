import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "tour:v1:status";

export type TourStatus = "unseen" | "completed" | "dismissed";

export interface TourStep {
  id: string;
  // Selector resolved at runtime so the tour follows whatever is on screen.
  selector: string;
  // Direction the curly arrow head points (pointing AT the target).
  arrow: "up" | "down" | "left" | "right";
  // Side the note panel sits relative to the target.
  notePlacement: "top" | "bottom" | "left" | "right";
  command: string;       // mono terminal-flavored line
  flavor: string;        // dancing-script flavor line
}

// Step list lives here (not in Tour.tsx) so Vite Fast Refresh stays clean
// — the component file only exports a component.
export const TOUR_STEPS: TourStep[] = [
  {
    id: "spotlight",
    selector: '[data-tour="spotlight-hint"]',
    arrow: "down",
    notePlacement: "top",
    command: "$ ⌘K",
    flavor: "opens command palette · jump anywhere",
  },
  {
    id: "dock",
    selector: '[data-tour="dock"]',
    arrow: "down",
    notePlacement: "top",
    command: "./apps",
    flavor: "every app lives here · hover to magnify",
  },
  {
    id: "stickynote",
    selector: '[data-tour="stickynote"]',
    arrow: "left",
    notePlacement: "right",
    command: "drag *",
    flavor: "every window is draggable · try moving this note",
  },
  {
    id: "about",
    selector: '[data-tour="about-icon"]',
    arrow: "left",
    notePlacement: "right",
    command: "open ./about",
    flavor: "a little choreographed surprise lives here",
  },
];

const readStatus = (): TourStatus => {
  if (typeof window === "undefined") return "unseen";
  const v = window.localStorage.getItem(STORAGE_KEY);
  if (v === "completed" || v === "dismissed") return v;
  return "unseen";
};

const writeStatus = (s: TourStatus) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, s);
};

// Module-scoped event bus so any component can drive the tour.
type Listener = () => void;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach((l) => l());

let activeStep = -1;          // -1 = closed
let currentStatus: TourStatus = readStatus();

export const startTour = () => {
  activeStep = 0;
  notify();
};

export const closeTour = (reason: "completed" | "dismissed") => {
  activeStep = -1;
  currentStatus = reason;
  writeStatus(reason);
  notify();
};

export const nextStep = (totalSteps: number) => {
  if (activeStep < 0) return;
  if (activeStep + 1 >= totalSteps) {
    closeTour("completed");
    return;
  }
  activeStep += 1;
  notify();
};

export const prevStep = () => {
  if (activeStep <= 0) return;
  activeStep -= 1;
  notify();
};

export const resetTour = () => {
  currentStatus = "unseen";
  writeStatus("unseen");
  notify();
};

export const useTour = () => {
  const [, force] = useState(0);

  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);

  const isOpen = activeStep >= 0;

  return {
    isOpen,
    stepIndex: activeStep,
    status: currentStatus,
    start: useCallback(() => startTour(), []),
    close: useCallback((r: "completed" | "dismissed" = "dismissed") => closeTour(r), []),
    next: useCallback((total: number) => nextStep(total), []),
    prev: useCallback(() => prevStep(), []),
    reset: useCallback(() => resetTour(), []),
  };
};
