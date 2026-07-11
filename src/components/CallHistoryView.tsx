import React, { useState } from 'react';
import { CallLog } from '../types';
import { History, Search, PhoneCall, Clock, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, PhoneForwarded } from 'lucide-react';

interface CallHistoryViewProps {
  calls: CallLog[];
  onToggleActionItem: (callId: string, actionId: string) => void;
  onSimulateCall: () => void;
}

export const CallHistoryView: React.FC<CallHistoryViewProps> = ({ calls, onToggleActionItem, onSimulateCall }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');
  const [expandedCallId, setExpandedCallId] = useState<string | null>(calls[0]?.id || null);

  const filteredCalls = calls.filter((c) => {
    const matchesSearch = c.callerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.phoneNumber.includes(searchQuery) ||
                          c.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'ALL' || c.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <History className="w-6 h-6 text-cyan-400" />
            <span>Call Logs & Receptionist History</span>
          </h1>
          <p className="text-sm text-slate-400">Complete record of missed calls handled by Shreya AI with Whisper transcriptions and Gemma summaries.</p>
        </div>
        <button
          onClick={onSimulateCall}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 w-fit"
        >
          <PhoneCall className="w-4 h-4 text-slate-950" />
          <span>Simulate New Call</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by caller name, phone number, or keywords..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {['ALL', 'URGENT', 'HIGH', 'NORMAL', 'LOW'].map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap ${
                priorityFilter === p
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Calls List */}
      <div className="space-y-4">
        {filteredCalls.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 space-y-2">
            <AlertCircle className="w-8 h-8 mx-auto text-slate-600" />
            <p className="font-mono text-sm">No matching call logs found.</p>
          </div>
        ) : (
          filteredCalls.map((call) => {
            const isExpanded = expandedCallId === call.id;
            return (
              <div
                key={call.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all shadow-lg space-y-4"
              >
                {/* Call Card Top Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 font-bold font-mono text-base">
                      {call.callerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-base">{call.callerName}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          call.priority === 'URGENT' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                          call.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {call.priority}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                          {call.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{call.phoneNumber} • {call.relationship}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-slate-500" /> {call.timestamp}</span>
                    <span>•</span>
                    <span>{call.audioDuration}</span>
                    <button
                      onClick={() => setExpandedCallId(isExpanded ? null : call.id)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors ml-2"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 text-sm text-slate-300 space-y-1">
                  <p className="font-semibold text-xs text-cyan-400 uppercase font-mono tracking-wider">🤖 Gemma AI Summary:</p>
                  <p className="leading-relaxed text-slate-200">{call.summary}</p>
                </div>

                {/* Expanded Details: Transcript & Action Items */}
                {isExpanded && (
                  <div className="space-y-4 pt-4 border-t border-slate-800 animate-in fade-in duration-200">
                    {/* Action Items */}
                    {call.actionItems.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 mr-1.5" /> Action Items & Deadlines:
                        </span>
                        <div className="space-y-1.5">
                          {call.actionItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between text-xs bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800">
                              <span className={item.completed ? 'line-through text-slate-500' : 'text-slate-200'}>
                                {item.task} {item.deadline && <span className="text-cyan-400 font-mono ml-1">({item.deadline})</span>}
                              </span>
                              <button
                                onClick={() => onToggleActionItem(call.id, item.id)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-colors ${
                                  item.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-300 hover:bg-cyan-600 hover:text-white'
                                }`}
                              >
                                {item.completed ? 'Completed' : 'Mark Done'}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Full Whisper Transcript */}
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Whisper.cpp Audio Transcript:</span>
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs max-h-60 overflow-y-auto">
                        {call.transcript.map((t, idx) => (
                          <div key={idx} className="flex flex-col space-y-0.5">
                            <div className="flex items-center space-x-2 text-slate-500">
                              <span className={t.sender === 'SHREYA' ? 'text-cyan-400 font-bold' : 'text-teal-400 font-bold'}>
                                {t.sender === 'SHREYA' ? 'Shreya AI' : call.callerName}
                              </span>
                              <span>[{t.timestamp}]</span>
                            </div>
                            <p className="text-slate-300 pl-2 border-l border-slate-800">{t.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2">
                      <span>Follow-up: <strong className="text-slate-200">{call.followUp}</strong></span>
                      <button
                        onClick={() => alert(`Initiating manual callback to ${call.callerName} (${call.phoneNumber})...`)}
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors"
                      >
                        <PhoneForwarded className="w-3.5 h-3.5" />
                        <span>Callback Now</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
