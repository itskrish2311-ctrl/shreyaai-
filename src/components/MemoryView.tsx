import React, { useState } from 'react';
import { MemoryItem, CallPriority } from '../types';
import { Database, Search, UserCheck, Plus, Sparkles, Phone, Calendar, CheckSquare } from 'lucide-react';

interface MemoryViewProps {
  memories: MemoryItem[];
  onAddMemory: (newMem: MemoryItem) => void;
}

export const MemoryView: React.FC<MemoryViewProps> = ({ memories, onAddMemory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newPerson, setNewPerson] = useState('');
  const [newRelationship, setNewRelationship] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newFacts, setNewFacts] = useState('');
  const [newPriority, setNewPriority] = useState<CallPriority>('NORMAL');

  const filteredMemories = memories.filter((m) => {
    const q = searchQuery.toLowerCase();
    return (
      m.person.toLowerCase().includes(q) ||
      m.relationship.toLowerCase().includes(q) ||
      m.phone.includes(q) ||
      m.importantFacts.some((f) => f.toLowerCase().includes(q)) ||
      m.searchIndex.some((s) => s.includes(q))
    );
  });

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPerson.trim()) return;

    const item: MemoryItem = {
      id: `mem-${Date.now()}`,
      person: newPerson,
      relationship: newRelationship || 'Contact',
      phone: newPhone || '+91 90000 00000',
      previousConversationsCount: 1,
      lastContactDate: 'Just now',
      tasks: [],
      importantFacts: newFacts ? newFacts.split(',').map(f => f.trim()) : ['Added manually by Krishna'],
      priority: newPriority,
      historySummary: 'Manually seeded memory profile stored in offline vector DB.',
      searchIndex: [newPerson.toLowerCase(), newRelationship.toLowerCase()]
    };

    onAddMemory(item);
    setNewPerson('');
    setNewRelationship('');
    setNewPhone('');
    setNewFacts('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Database className="w-6 h-6 text-cyan-400" />
            <span>Persistent AI Memory Layer</span>
          </h1>
          <p className="text-sm text-slate-400">Remembering people, relationships, phone numbers, past conversations, and important facts across app restarts.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 w-fit"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Add Memory Profile</span>
        </button>
      </div>

      {/* Add Memory Form Modal / Drawer */}
      {isAdding && (
        <form onSubmit={handleCreateMemory} className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>New Persistent Memory Entry</span>
            </h3>
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-white">✕</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-mono text-slate-400 mb-1 block">Person Name</label>
              <input
                type="text"
                value={newPerson}
                onChange={(e) => setNewPerson(e.target.value)}
                placeholder="e.g. Dr. Ramesh"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                required
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 mb-1 block">Relationship</label>
              <input
                type="text"
                value={newRelationship}
                onChange={(e) => setNewRelationship(e.target.value)}
                placeholder="e.g. Cardiologist"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 mb-1 block">Phone Number</label>
              <input
                type="text"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="+91 98765 11223"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-slate-400 mb-1 block">Important Facts (comma separated)</label>
              <input
                type="text"
                value={newFacts}
                onChange={(e) => setNewFacts(e.target.value)}
                placeholder="Allergic to penicillin, prefers morning appointments"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 mb-1 block">Priority Level</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as CallPriority)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="URGENT">URGENT</option>
                <option value="HIGH">HIGH</option>
                <option value="NORMAL">NORMAL</option>
                <option value="LOW">LOW</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-md shadow-cyan-500/20"
            >
              Save Memory
            </button>
          </div>
        </form>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search memory vector database by person, relationship, facts, or keywords..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Memory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMemories.map((mem) => (
          <div
            key={mem.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all shadow-lg space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-teal-400 font-bold font-mono">
                    {mem.person.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{mem.person}</h3>
                    <p className="text-xs text-cyan-400 font-mono">{mem.relationship}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full ${
                  mem.priority === 'URGENT' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                  mem.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-slate-800 text-slate-300'
                }`}>
                  {mem.priority}
                </span>
              </div>

              <div className="flex items-center space-x-4 text-xs font-mono text-slate-400 pt-1">
                <span className="flex items-center"><Phone className="w-3.5 h-3.5 mr-1 text-slate-500" /> {mem.phone}</span>
                <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" /> {mem.previousConversationsCount} calls</span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                {mem.historySummary}
              </p>

              {/* Important Facts */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Important Facts:</span>
                <div className="flex flex-wrap gap-1.5">
                  {mem.importantFacts.map((fact, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-200 border border-slate-700/60 font-mono">
                      • {fact}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tasks */}
              {mem.tasks.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center">
                    <CheckSquare className="w-3.5 h-3.5 text-teal-400 mr-1" /> Active Tasks:
                  </span>
                  <div className="space-y-1">
                    {mem.tasks.map((task, idx) => (
                      <div key={idx} className="text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
                        {task}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Last contact: {mem.lastContactDate}</span>
              <span className="text-cyan-400">ID: {mem.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
