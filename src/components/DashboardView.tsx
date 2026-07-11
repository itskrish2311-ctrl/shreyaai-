import React from 'react';
import { CallLog, MemoryItem } from '../types';
import { PhoneCall, CheckCircle2, Clock, AlertTriangle, ShieldCheck, ArrowRight, UserCheck, Bot, Sparkles, Activity } from 'lucide-react';

interface DashboardViewProps {
  calls: CallLog[];
  memories: MemoryItem[];
  onSimulateCall: () => void;
  onNavigateTab: (tab: string) => void;
  onToggleActionItem: (callId: string, actionId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  calls,
  memories,
  onSimulateCall,
  onNavigateTab,
  onToggleActionItem,
}) => {
  const urgentCalls = calls.filter((c) => c.priority === 'URGENT' || c.priority === 'HIGH');
  const pendingActions = calls.flatMap((c) => c.actionItems.map((a) => ({ ...a, callerName: c.callerName, callId: c.id })));
  const uncompletedActions = pendingActions.filter((a) => !a.completed);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 p-6 sm:p-8 border border-slate-700/60 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Offline AI Receptionist Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Krishna's Phone Assistant & Memory Layer
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Shreya AI is actively guarding your line. Automatically answering missed calls after a configurable delay, conversing naturally via offline Gemma 2B, transcribing with Whisper.cpp, and building searchable long-term memory.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={onSimulateCall}
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all transform active:scale-95"
            >
              <PhoneCall className="w-4 h-4 text-slate-950 animate-bounce" />
              <span>Simulate Missed Call</span>
            </button>
            <button
              onClick={() => onNavigateTab('memory')}
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all"
            >
              <span>Explore Memory ({memories.length})</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Calls Handled Today</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{calls.length}</span>
            <span className="text-xs font-mono text-emerald-400 flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> 100% Offline
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Zero cloud API leakage</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Urgent Action Items</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{uncompletedActions.length}</span>
            <span className="text-xs font-mono text-amber-400">Requires review</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Extracted from call transcripts</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Persistent Memories</span>
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{memories.length}</span>
            <span className="text-xs font-mono text-teal-400">Indexed vectors</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Survives app restarts</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Inference Latency</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">42ms</span>
            <span className="text-xs font-mono text-cyan-400">28.4 tok/sec</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">MediaPipe Gemma 2B Q4_K</p>
        </div>
      </div>

      {/* Main Content Grid: Recent Calls & Action Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Calls Left 2 Cols */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <PhoneCall className="w-5 h-5 text-cyan-400" />
              <span>Recent Receptionist Call Logs</span>
            </h2>
            <button
              onClick={() => onNavigateTab('calls')}
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {calls.slice(0, 3).map((call) => (
              <div
                key={call.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition-all shadow-md space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 font-bold font-mono">
                      {call.callerName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-white">{call.callerName}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          call.priority === 'URGENT' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                          call.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {call.priority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono">{call.phoneNumber} • {call.relationship}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{call.timestamp}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-sm text-slate-300">
                  <p className="font-medium text-slate-200 mb-1">🤖 AI Summary:</p>
                  <p>{call.summary}</p>
                </div>

                {call.actionItems.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Action Items:</span>
                    <div className="space-y-1">
                      {call.actionItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs bg-slate-800/40 px-3 py-1.5 rounded-lg border border-slate-700/50">
                          <span className={item.completed ? 'line-through text-slate-500' : 'text-slate-200'}>
                            {item.task} {item.deadline && <span className="text-cyan-400 ml-1">({item.deadline})</span>}
                          </span>
                          <button
                            onClick={() => onToggleActionItem(call.id, item.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                              item.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-300 hover:bg-cyan-600 hover:text-white'
                            }`}
                          >
                            {item.completed ? 'Completed' : 'Mark Done'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Pending Tasks & Quick Memory */}
        <div className="space-y-6">
          {/* Action Checklist Widget */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span>Pending Action Items</span>
              </h3>
              <span className="text-xs font-mono bg-teal-500/10 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30">
                {uncompletedActions.length} Open
              </span>
            </div>

            <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              {uncompletedActions.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs font-mono">
                  All action items completed! 🎉
                </div>
              ) : (
                uncompletedActions.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => onToggleActionItem(item.callId, item.id)}
                      className="mt-0.5 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                    />
                    <div className="text-xs">
                      <p className="text-slate-200 font-medium">{item.task}</p>
                      <p className="text-slate-400 mt-0.5 font-mono">From: {item.callerName}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Memory Highlights */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center space-x-2">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span>Memory Highlights</span>
              </h3>
              <button
                onClick={() => onNavigateTab('memory')}
                className="text-xs text-cyan-400 hover:text-cyan-300"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {memories.slice(0, 3).map((mem) => (
                <div key={mem.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{mem.person}</span>
                    <span className="font-mono text-cyan-400">{mem.relationship}</span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1">{mem.historySummary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
