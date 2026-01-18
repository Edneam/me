import { useState, useEffect } from "react";
import { CheckSquare, Plus, Trash2, X, Terminal, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export const MobileNotes = () => {
    const [tasks, setTasks] = useState<Todo[]>([
        { id: 1, text: "Ship this portfolio", completed: true },
        { id: 2, text: "Bag a Brown Curly Baddie", completed: true },
        { id: 3, text: "Drink Black Coffee", completed: false },
        { id: 4, text: "Update projects", completed: false },
        { id: 5, text: "Explore new tools", completed: false },
        { id: 6, text: "Get a job", completed: false },
    ]);
    const [newTask, setNewTask] = useState("");

    const addTask = () => {
        if (!newTask.trim()) return;
        setTasks(prev => [...prev, { id: Date.now(), text: newTask, completed: false }]);
        setNewTask("");
    };

    const toggleTask = (id: number) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id: number) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    };

    return (
        <div className="h-full w-full bg-black text-white flex flex-col relative overflow-hidden font-mono">
            {/* Grid Background */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
                 style={{ 
                   backgroundImage: 'linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)', 
                   backgroundSize: '40px 40px' 
                 }} 
            />

            {/* Header */}
            <div className="pt-8 px-6 pb-4 relative z-10 flex items-center justify-between border-b border-green-900/30 bg-black/80 backdrop-blur-sm">
                <div>
                    <h1 className="text-xl font-bold tracking-widest text-green-500 uppercase flex items-center gap-2">
                        <Target className="w-5 h-5 animate-pulse" />
                        MISSION_LOG
                    </h1>
                    <p className="text-[10px] text-green-500/50 mt-1">OBJECTIVES_REMAINING: {tasks.filter(t => !t.completed).length}</p>
                </div>
                <div className="h-2 w-2 bg-green-500 rounded-full animate-ping" />
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3 relative z-10">
                <AnimatePresence>
                    {tasks.map(task => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={cn(
                                "group flex items-center gap-4 p-4 rounded-sm border border-green-500/20 transition-all relative overflow-hidden",
                                task.completed ? "bg-green-900/10 opacity-60" : "bg-[#0a0a0a] hover:bg-green-900/10 hover:border-green-500/40"
                            )}
                        >
                            {/* Selection Marker */}
                            <div className={cn("absolute left-0 top-0 bottom-0 w-1 transition-colors", task.completed ? "bg-green-500/30" : "bg-green-500")} />

                            <button 
                                onClick={() => toggleTask(task.id)}
                                className={cn(
                                    "w-5 h-5 border flex items-center justify-center transition-all",
                                    task.completed ? "bg-green-500/20 border-green-500 text-green-500" : "border-green-500/50 text-transparent hover:border-green-400"
                                )}
                            >
                                <span className="text-[10px]">{task.completed ? "X" : ""}</span>
                            </button>
                            
                            <span className={cn("flex-1 text-sm tracking-wide font-medium", task.completed && "text-green-500/40 line-through decoration-green-500/40")}>
                                {task.text}
                            </span>

                            <button onClick={() => deleteTask(task.id)} className="text-green-500/30 hover:text-red-500 p-2 transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black border-t border-green-900/30 relative z-20">
                <div className="flex gap-2 items-center">
                    <div className="flex-1 relative group">
                        <div className="absolute inset-0 bg-green-500/5 rounded-lg blur-sm group-focus-within:bg-green-500/10 transition-colors" />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500/50">
                            <Terminal className="w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="INPUT_NEW_OBJECTIVE..."
                            className="w-full bg-[#0a0a0a] text-green-400 placeholder:text-green-900/50 rounded-lg py-3 pl-10 pr-10 border border-green-500/20 focus:outline-none focus:border-green-500/50 text-sm font-mono tracking-wide"
                            onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        />
                        {newTask && (
                            <button onClick={() => setNewTask("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500/30 hover:text-green-500">
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                    <button 
                        onClick={addTask}
                        disabled={!newTask.trim()}
                        className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-500 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-green-500/20 transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};
