import React, { useState } from 'react';
import { SystemLog } from '../types';
import { Terminal, Trash2, Filter } from 'lucide-react';

interface SystemLogsViewProps {
  logs: SystemLog[];
  onClearLogs: () => void;
}

export const SystemLogsView: React.FC<SystemLogsViewProps> = ({ logs, onClearLogs }) => {
  const [subsystemFilter, setSubsystemFilter] = useState<string>('ALL');

  const filteredLogs = logs.filter((l) => subsystemFilter === 'ALL' || l.subsystem === subsystemFilter);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Terminal className="w-6 h-6 text-cyan-400" />
            <span>Subsystem Telemetry & Logs</span>
          </h1>
          <p className="text-sm text-slate-400">Real-time log stream from CallMonitorService, GemmaEngine, WhisperEngine, and MemoryManager.</p>
        </div>
        <button
          onClick={onClearLogs}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-mono transition-colors w-fit"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Logs</span>
        </button>
      </div>

      {/* Subsystem Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        <span className="text-xs font-mono text-slate-500 flex items-center mr-2"><Filter className="w-3.5 h-3.5 mr-1" /> Filter:</span>
        {['ALL', 'TELEPHONY', 'WHISPER', 'GEMMA', 'MEMORY', 'CALLBACK', 'SERVICE'].map((sub) => (
          <button
            key={sub}
            onClick={() => setSubsystemFilter(sub)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all whitespace-nowrap ${
              subsystemFilter === sub
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Log Console Container */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl font-mono text-xs space-y-3 min-h-[450px] max-h-[600px] overflow-y-auto">
        {filteredLogs.length === 0 ? (
          <div className="text-center py-20 text-slate-600">
            No system logs matching the selected filter.
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-slate-500">[{log.timestamp}]</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  log.subsystem === 'GEMMA' ? 'bg-teal-500/20 text-teal-300' :
                  log.subsystem === 'WHISPER' ? 'bg-cyan-500/20 text-cyan-300' :
                  log.subsystem === 'TELEPHONY' ? 'bg-indigo-500/20 text-indigo-300' :
                  log.subsystem === 'MEMORY' ? 'bg-amber-500/20 text-amber-300' :
                  'bg-slate-800 text-slate-300'
                }`}>
                  {log.subsystem}
                </span>
                <span className="text-slate-200">{log.message}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded w-fit ${
                log.level === 'SUCCESS' ? 'text-emerald-400 bg-emerald-950/60' :
                log.level === 'WARN' ? 'text-amber-400 bg-amber-950/60' :
                log.level === 'ERROR' ? 'text-red-400 bg-red-950/60' :
                'text-cyan-400 bg-cyan-950/60'
              }`}>
                {log.level}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
