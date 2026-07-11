import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Settings, Save, CheckCircle2 } from 'lucide-react';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdateSettings }) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Settings className="w-6 h-6 text-cyan-400" />
          <span>Shreya AI Configuration & Settings</span>
        </h1>
        <p className="text-sm text-slate-400">Customize speech recognition speed, auto-callback delay, AI summary style, and offline model parameters.</p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-sm flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Settings saved successfully and applied to offline engines.</span>
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Speech Speed */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
              Speech Speed: <strong className="text-cyan-400">{formData.speechSpeed}x</strong>
            </label>
            <input
              type="range"
              min="0.8"
              max="1.5"
              step="0.1"
              value={formData.speechSpeed}
              onChange={(e) => setFormData({ ...formData, speechSpeed: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 bg-slate-950"
            />
            <p className="text-xs text-slate-500">Android TTS pronunciation pacing.</p>
          </div>

          {/* Auto-Callback Delay */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
              Auto-Callback Delay: <strong className="text-cyan-400">{formData.autoCallbackDelaySeconds} seconds</strong>
            </label>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={formData.autoCallbackDelaySeconds}
              onChange={(e) => setFormData({ ...formData, autoCallbackDelaySeconds: parseInt(e.target.value) })}
              className="w-full accent-cyan-500 bg-slate-950"
            />
            <p className="text-xs text-slate-500">Wait time after missed call before Shreya dials back.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
          {/* Voice Type */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Voice Profile</label>
            <select
              value={formData.voiceType}
              onChange={(e) => setFormData({ ...formData, voiceType: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="en-IN-Neural2-A (Indian English)">en-IN-Neural2-A (Indian English)</option>
              <option value="en-US-Standard-C (American English)">en-US-Standard-C (American English)</option>
              <option value="en-GB-Neural2-B (British English)">en-GB-Neural2-B (British English)</option>
            </select>
          </div>

          {/* Summary Style */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">AI Summary Style</label>
            <select
              value={formData.summaryStyle}
              onChange={(e) => setFormData({ ...formData, summaryStyle: e.target.value as any })}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="DETAILED">Detailed Narrative + Action Items</option>
              <option value="CONCISE">Concise Executive Summary</option>
              <option value="BULLET_POINTS">Strict Bullet Points</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
          {/* Offline Model */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Offline LLM Model</label>
            <input
              type="text"
              value={formData.offlineModel}
              disabled
              className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-400 cursor-not-allowed font-mono"
            />
            <p className="text-xs text-slate-500">MediaPipe Gemma 2B IT (Q4_K)</p>
          </div>

          {/* Whisper Model */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Speech-to-Text Model</label>
            <input
              type="text"
              value={formData.whisperModel}
              disabled
              className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-400 cursor-not-allowed font-mono"
            />
            <p className="text-xs text-slate-500">Whisper.cpp tiny.en (Q5_K)</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-4">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.notificationsEnabled}
              onChange={(e) => setFormData({ ...formData, notificationsEnabled: e.target.checked })}
              className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500"
            />
            <span className="text-sm text-slate-200">Enable local push notifications for urgent call summaries & action items</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.debugMode}
              onChange={(e) => setFormData({ ...formData, debugMode: e.target.checked })}
              className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500"
            />
            <span className="text-sm text-slate-200">Enable verbose subsystem debug logging for development</span>
          </label>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-800">
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all"
          >
            <Save className="w-4 h-4 text-slate-950" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
