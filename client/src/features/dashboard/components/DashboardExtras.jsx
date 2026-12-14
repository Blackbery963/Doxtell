import React, { useState } from 'react';
import { Lightbulb, CheckCircle2, Circle, X, Plus } from 'lucide-react';

// Data placed right here for easy backend integration later
const TIPS = [
  { title: 'Trending Tag', desc: 'Use #Monochrome in your next post to reach 15% more viewers.' },
  { title: 'Best Time', desc: 'Post between 6 PM - 8 PM today for maximum engagement.' },
];

export function DashboardTips() {
  return (
    <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm ">
      <h3 className="font-bold flex items-center gap-2 mb-5 text-sm uppercase tracking-wider">
        <Lightbulb size={16} className="text-[#5C1A24]" /> Tips for you
      </h3>
      <ul className="space-y-4">
        {TIPS.map(tip => (
          <li key={tip.title} className="pl-3 border-l-2 border-[#5C1A24]/20">
            <p className="text-sm font-semibold">{tip.title}</p>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">{tip.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DashboardTasks() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Update price for presets", done: false },
    { id: 2, text: "Reply to DM from gallery", done: true },
  ]);
  const [newTask, setNewTask] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTask, done: false }]);
    setNewTask('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col">
      <div className="flex justify-between items-center mb-5">
        <h3 className="font-bold text-lg">Tasks</h3>
        <span className="text-[10px] uppercase font-bold text-gray-500 dark:text-zinc-400 bg-gray-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full">
          {todos.filter(t => !t.done).length} Pending
        </span>
      </div>
      <ul className="flex-1 overflow-y-auto space-y-2 mb-4">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-3 p-3 border border-gray-100 dark:border-zinc-800/60 rounded-xl hover:border-gray-200 dark:hover:border-zinc-700 transition cursor-pointer group" onClick={() => toggleTodo(t.id)}>
            {t.done ? <CheckCircle2 className="w-5 h-5 text-[#5C1A24] shrink-0" /> : <Circle className="w-5 h-5 text-gray-300 dark:text-zinc-600 group-hover:text-gray-400 transition shrink-0" />}
            <span className={`text-sm font-medium ${t.done ? 'line-through text-gray-400 dark:text-zinc-500' : 'text-gray-700 dark:text-zinc-200'}`}>{t.text}</span>
            <button onClick={(e) => { e.stopPropagation(); setTodos(todos.filter(x => x.id !== t.id)); }} className="ml-auto text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"><X size={16}/></button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleAddTodo} className="flex gap-2 mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800">
        <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Type a new task..." className="flex-1 h-11 px-4 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-transparent focus:border-[#5C1A24] text-sm focus:outline-none transition" />
        <button type="submit" className="h-11 w-11 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black flex justify-center items-center hover:bg-[#5C1A24] dark:hover:bg-[#b06060] transition shrink-0"><Plus size={20}/></button>
      </form>
    </div>
  );
}