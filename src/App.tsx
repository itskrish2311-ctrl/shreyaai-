/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { CallHistoryView } from './components/CallHistoryView';
import { MemoryView } from './components/MemoryView';
import { EngineStatusView } from './components/EngineStatusView';
import { AndroidBuildGuideView } from './components/AndroidBuildGuideView';
import { SettingsView } from './components/SettingsView';
import { SystemLogsView } from './components/SystemLogsView';
import { CallSimulatorModal } from './components/CallSimulatorModal';
import { INITIAL_CALL_LOGS, INITIAL_MEMORIES, INITIAL_SYSTEM_LOGS, INITIAL_SETTINGS } from './data/initialData';
import { CallLog, MemoryItem, SystemLog, AppSettings } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [calls, setCalls] = useState<CallLog[]>(INITIAL_CALL_LOGS);
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [logs, setLogs] = useState<SystemLog[]>(INITIAL_SYSTEM_LOGS);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  // Toggle action item completed status
  const handleToggleActionItem = (callId: string, actionId: string) => {
    setCalls(prev => prev.map(call => {
      if (call.id !== callId) return call;
      return {
        ...call,
        actionItems: call.actionItems.map(item => {
          if (item.id !== actionId) return item;
          const updatedCompleted = !item.completed;
          // Add system log
          const newLog: SystemLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            subsystem: 'MEMORY',
            level: 'INFO',
            message: `Action item "${item.task}" marked as ${updatedCompleted ? 'completed' : 'pending'}.`
          };
          setLogs(l => [newLog, ...l]);
          return { ...item, completed: updatedCompleted };
        })
      };
    }));
  };

  // Add new call log from simulator
  const handleSaveNewCall = (newCall: CallLog) => {
    setCalls(prev => [newCall, ...prev]);

    // Also add log
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      subsystem: 'TELEPHONY',
      level: 'SUCCESS',
      message: `Missed call from ${newCall.callerName} successfully handled by Shreya AI receptionist. Summary generated.`
    };
    setLogs(l => [newLog, ...l]);

    // Update or add memory profile
    setMemories(prev => {
      const existing = prev.find(m => m.person.toLowerCase() === newCall.callerName.toLowerCase());
      if (existing) {
        return prev.map(m => m.id === existing.id ? {
          ...m,
          previousConversationsCount: m.previousConversationsCount + 1,
          lastContactDate: 'Just now',
          tasks: [...m.tasks, ...newCall.actionItems.map(a => a.task)]
        } : m);
      } else {
        const newMem: MemoryItem = {
          id: `mem-${Date.now()}`,
          person: newCall.callerName,
          relationship: newCall.relationship,
          phone: newCall.phoneNumber,
          previousConversationsCount: 1,
          lastContactDate: 'Just now',
          tasks: newCall.actionItems.map(a => a.task),
          importantFacts: [newCall.summary],
          priority: newCall.priority,
          historySummary: newCall.summary,
          searchIndex: [newCall.callerName.toLowerCase(), newCall.relationship.toLowerCase()]
        };
        return [newMem, ...prev];
      }
    });
  };

  // Add memory profile manually
  const handleAddMemory = (newMem: MemoryItem) => {
    setMemories(prev => [newMem, ...prev]);
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      subsystem: 'MEMORY',
      level: 'SUCCESS',
      message: `Manual memory profile created for ${newMem.person}.`
    };
    setLogs(l => [newLog, ...l]);
  };

  // Update settings
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      subsystem: 'SERVICE',
      level: 'SUCCESS',
      message: `Shreya AI configuration updated successfully.`
    };
    setLogs(l => [newLog, ...l]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSimulateCall={() => setIsSimulatorOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardView
            calls={calls}
            memories={memories}
            onSimulateCall={() => setIsSimulatorOpen(true)}
            onNavigateTab={setActiveTab}
            onToggleActionItem={handleToggleActionItem}
          />
        )}

        {activeTab === 'calls' && (
          <CallHistoryView
            calls={calls}
            onToggleActionItem={handleToggleActionItem}
            onSimulateCall={() => setIsSimulatorOpen(true)}
          />
        )}

        {activeTab === 'memory' && (
          <MemoryView
            memories={memories}
            onAddMemory={handleAddMemory}
          />
        )}

        {activeTab === 'engine' && (
          <EngineStatusView />
        )}

        {activeTab === 'android' && (
          <AndroidBuildGuideView />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}

        {activeTab === 'logs' && (
          <SystemLogsView
            logs={logs}
            onClearLogs={() => setLogs([])}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs font-mono text-slate-500">
        <p>Shreya AI • Offline AI Receptionist & Phone Assistant for Krishna • 100% Air-Gapped MediaPipe Gemma & Whisper.cpp</p>
      </footer>

      {/* Call Simulator Modal */}
      <CallSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        onSaveCall={handleSaveNewCall}
      />
    </div>
  );
}
