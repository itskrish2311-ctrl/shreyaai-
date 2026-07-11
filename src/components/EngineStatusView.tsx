import React from 'react';
import { Cpu, Radio, ShieldCheck, Zap, HardDrive, Activity, Server } from 'lucide-react';

export const EngineStatusView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Cpu className="w-6 h-6 text-teal-400" />
          <span>Offline AI & Telephony Engines</span>
        </h1>
        <p className="text-sm text-slate-400">Deep telemetry for MediaPipe LLM Inference, Whisper.cpp speech recognition, and Android Telecom service bindings.</p>
      </div>

      {/* Engine Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gemma 2B LLM Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">MediaPipe Gemma 2B IT</h3>
                <p className="text-xs text-teal-400 font-mono">Offline LLM Inference Engine</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
              ● RUNNING
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Quantization Format:</span>
              <span className="text-white">Q4_K (Mixed 4-bit)</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Model File Size:</span>
              <span className="text-white">1.42 GB</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">RAM Allocation:</span>
              <span className="text-teal-300">1.15 GB / 6.0 GB</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Inference Speed:</span>
              <span className="text-cyan-300">28.4 tokens / sec</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Average Latency:</span>
              <span className="text-emerald-300">42ms per chunk</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-teal-950/30 border border-teal-500/30 text-xs text-teal-200">
            <p className="font-bold mb-1 flex items-center"><ShieldCheck className="w-4 h-4 mr-1 text-teal-400" /> 100% Air-Gapped Offline</p>
            No data leaves the device. All reasoning, summarization, and action extraction executed directly on local NPU/CPU.
          </div>
        </div>

        {/* Whisper.cpp STT Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <Radio className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Whisper.cpp Tiny.en</h3>
                <p className="text-xs text-cyan-400 font-mono">Offline Speech-to-Text Runtime</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
              ● READY
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Model Version:</span>
              <span className="text-white">tiny.en (Quantized Q5_K)</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Model File Size:</span>
              <span className="text-white">74 MB</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Audio Sample Rate:</span>
              <span className="text-cyan-300">16,000 Hz (PCM Mono)</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Word Error Rate (WER):</span>
              <span className="text-emerald-300">3.2% (English)</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Real-Time Factor (RTF):</span>
              <span className="text-teal-300">0.08x (Blazingly Fast)</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-200">
            <p className="font-bold mb-1 flex items-center"><Zap className="w-4 h-4 mr-1 text-cyan-400" /> Real-Time Audio Streaming</p>
            Processes raw audio buffers from telephony call monitor service with zero cloud roundtrips.
          </div>
        </div>
      </div>

      {/* Telephony Service & Hardware Metrics */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base flex items-center space-x-2">
          <Server className="w-5 h-5 text-indigo-400" />
          <span>CallMonitorService & Hardware Telemetry</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-slate-400 flex items-center"><Activity className="w-3.5 h-3.5 text-cyan-400 mr-1.5" /> Service Status</span>
            <p className="text-emerald-400 font-bold text-sm">Foreground Service Active</p>
            <p className="text-slate-500">Android Telecom APIs bound to PhoneStateListener</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-slate-400 flex items-center"><HardDrive className="w-3.5 h-3.5 text-teal-400 mr-1.5" /> Storage Footprint</span>
            <p className="text-teal-300 font-bold text-sm">1.52 GB Total</p>
            <p className="text-slate-500">Includes Gemma 2B, Whisper tiny.en, and SQLite Vector DB</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-slate-400 flex items-center"><Zap className="w-3.5 h-3.5 text-amber-400 mr-1.5" /> Battery Optimization</span>
            <p className="text-amber-300 font-bold text-sm">Low Power Mode</p>
            <p className="text-slate-500">NPU sleep enabled between call events</p>
          </div>
        </div>
      </div>
    </div>
  );
};
