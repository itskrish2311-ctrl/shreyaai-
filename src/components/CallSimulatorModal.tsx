import React, { useState, useEffect } from 'react';
import { CallLog } from '../types';
import { Phone, PhoneOff, Bot, Sparkles, Send, CheckCircle2, AlertCircle, Radio } from 'lucide-react';

interface CallSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveCall: (newCall: CallLog) => void;
}

const SAMPLE_CALLERS = [
  { name: 'Vikram Patel', phone: '+91 98765 43210', relationship: 'Lead Architect', initialMessage: 'Hi Shreya, I need Krishna to review the database migration PR #412 before tonight at 8 PM.' },
  { name: 'Meera Nair', phone: '+91 98112 55667', relationship: 'Venture Capitalist', initialMessage: 'Hello Shreya, calling to confirm our investor demo pitch session on Thursday at 3 PM at the office.' },
  { name: 'Aarav Sharma', phone: '+91 99112 33445', relationship: 'Product Manager', initialMessage: 'Hey, urgent sprint release blocker on authentication module. Need Krishna on the bridge.' },
];

export const CallSimulatorModal: React.FC<CallSimulatorModalProps> = ({ isOpen, onClose, onSaveCall }) => {
  const [step, setStep] = useState<'RINGING' | 'MISSED_WAIT' | 'CALLBACK_CONNECTING' | 'ACTIVE_CALL' | 'COMPLETED'>('RINGING');
  const [selectedCaller, setSelectedCaller] = useState(SAMPLE_CALLERS[0]);
  const [countdown, setCountdown] = useState(5);
  const [transcript, setTranscript] = useState<{ sender: 'SHREYA' | 'CALLER'; text: string; timestamp: string }[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState<CallLog | null>(null);

  // Handle ringing / 5s automatic callback timer without user intervention
  useEffect(() => {
    if (!isOpen) {
      setStep('RINGING');
      setCountdown(5);
      setTranscript([]);
      setGeneratedSummary(null);
      return;
    }

    if (step === 'RINGING') {
      const timer = setTimeout(() => {
        setStep('MISSED_WAIT');
        setCountdown(5);
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (step === 'MISSED_WAIT') {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        // Automatically trigger outbound callback without user intervention!
        setStep('CALLBACK_CONNECTING');
        const timer = setTimeout(() => {
          setStep('ACTIVE_CALL');
          const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const initialT = [
            { sender: 'SHREYA' as const, text: `Hello. This is Shreya. Krishna's AI assistant. Krishna is currently unavailable. May I take a message?`, timestamp: nowStr },
            { sender: 'CALLER' as const, text: selectedCaller.initialMessage, timestamp: nowStr }
          ];
          setTranscript(initialT);

          // Simulate Shreya's Gemma response after 1.2s
          setTimeout(() => {
            const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setTranscript(prev => [
              ...prev,
              { sender: 'SHREYA', text: `I have noted that. "${selectedCaller.initialMessage}". I am recording this in Krishna's persistent memory and queuing high-priority notification. Is there any specific deadline?`, timestamp: replyTime }
            ]);
          }, 1200);
        }, 1800);
        return () => clearTimeout(timer);
      }
    }
  }, [isOpen, step, countdown, selectedCaller]);

  if (!isOpen) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const userMsg = customInput;
    setCustomInput('');

    setTranscript(prev => [...prev, { sender: 'CALLER', text: userMsg, timestamp: timeStr }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTranscript(prev => [
        ...prev,
        {
          sender: 'SHREYA',
          text: `Understood. "${userMsg}" has been logged via Whisper STT and processed by Gemma 2B offline reasoning.`,
          timestamp: replyTime
        }
      ]);
    }, 1400);
  };

  const handleAutoFinishCall = () => {
    const summaryData: CallLog = {
      id: `call-${Date.now()}`,
      callerName: selectedCaller.name,
      phoneNumber: selectedCaller.phone,
      relationship: selectedCaller.relationship,
      timestamp: 'Just now (Auto Callback)',
      durationSeconds: 58,
      status: 'HANDLED_BY_SHREYA',
      priority: 'URGENT',
      callbackRequired: true,
      transcript: transcript,
      summary: `${selectedCaller.name} missed call was automatically called back by Shreya AI after 5 seconds without user intervention. Caller stated: "${selectedCaller.initialMessage}". Action items extracted and synced to memory.`,
      actionItems: [
        { id: `act-${Date.now()}`, task: `Review request from ${selectedCaller.name} regarding project deliverables`, completed: false, deadline: 'Today' }
      ],
      deadlines: ['Today'],
      followUp: 'Notify Krishna via push notification.',
      audioDuration: '0m 58s'
    };

    setGeneratedSummary(summaryData);
    setStep('COMPLETED');
    onSaveCall(summaryData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-cyan-500/40 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-800/90 border-b border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base">Real-Time Autonomous Missed Call Workflow</h2>
              <p className="text-xs text-slate-400 font-mono">5-Second Auto-Callback & Offline Gemma / Whisper Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Step 1: Ringing */}
          {step === 'RINGING' && (
            <div className="space-y-4">
              <label className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">1. Select Incoming Caller Simulation:</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SAMPLE_CALLERS.map((caller) => (
                  <button
                    key={caller.name}
                    onClick={() => setSelectedCaller(caller)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedCaller.name === caller.name
                        ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-md'
                        : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <p className="font-semibold text-sm">{caller.name}</p>
                    <p className="text-xs text-cyan-300 font-mono mt-0.5">{caller.relationship}</p>
                  </button>
                ))}
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-b from-cyan-950/50 to-slate-950 border border-cyan-500/40 text-center space-y-4 shadow-xl">
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 animate-ping">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Incoming Call Ringing...</h3>
                  <p className="text-cyan-300 font-mono text-lg mt-1">{selectedCaller.name}</p>
                  <p className="text-xs text-slate-400 font-mono">{selectedCaller.phone} • {selectedCaller.relationship}</p>
                </div>
                <div className="text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-xl inline-block">
                  Krishna is busy / unavailable. Letting call ring out to trigger Shreya AI.
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Missed Call & 5s Automatic Callback Countdown */}
          {step === 'MISSED_WAIT' && (
            <div className="p-8 rounded-2xl bg-slate-950 border border-cyan-500/40 text-center space-y-6 shadow-2xl">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Call Missed by Krishna</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Without any user intervention, Shreya AI is automatically initiating an outbound callback to <strong className="text-cyan-400">{selectedCaller.name}</strong> in:
                </p>
                <div className="text-4xl font-extrabold text-cyan-400 font-mono pt-2 animate-pulse">
                  {countdown} seconds
                </div>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden max-w-sm mx-auto">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full transition-all duration-1000"
                  style={{ width: `${(countdown / 5) * 100}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 font-mono">Android Telecom API + Whisper.cpp + Gemma 2B standby</p>
            </div>
          )}

          {/* Step 3: Callback Connecting */}
          {step === 'CALLBACK_CONNECTING' && (
            <div className="p-8 rounded-2xl bg-slate-950 border border-teal-500/40 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 animate-spin">
                <Radio className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white">Shreya AI Dialing Callback Automatically...</h3>
              <p className="text-xs text-slate-400 font-mono">Placing outbound call to {selectedCaller.phoneNumber} via local Android Telecom Manager</p>
            </div>
          )}

          {/* Step 4: Active AI Conversation */}
          {step === 'ACTIVE_CALL' && (
            <div className="space-y-4 flex flex-col h-[380px]">
              <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 text-xs font-mono">
                <span className="flex items-center text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping mr-2" />
                  Live AI Conversation (Auto-Callback Active)
                </span>
                <span className="text-cyan-300">{selectedCaller.name} ({selectedCaller.phone})</span>
              </div>

              {/* Chat Transcript Stream */}
              <div className="flex-1 overflow-y-auto space-y-3 p-4 rounded-2xl bg-slate-950/90 border border-slate-800">
                {transcript.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${msg.sender === 'SHREYA' ? 'items-start' : 'items-end'}`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1 text-[10px] font-mono text-slate-400">
                      <span>{msg.sender === 'SHREYA' ? '🤖 Shreya AI (Gemma)' : `👤 ${selectedCaller.name}`}</span>
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'SHREYA'
                          ? 'bg-cyan-950/70 border border-cyan-800/60 text-cyan-100 rounded-tl-sm'
                          : 'bg-slate-800 border border-slate-700 text-slate-100 rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 bg-cyan-950/40 p-3 rounded-xl w-fit">
                    <Bot className="w-4 h-4 animate-bounce" />
                    <span>Whisper.cpp transcribing & Gemma 2B reasoning...</span>
                  </div>
                )}
              </div>

              {/* Input for testing caller replies */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder={`Simulate ${selectedCaller.name} responding...`}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center space-x-1 shadow-md shadow-cyan-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </form>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleAutoFinishCall}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm flex items-center space-x-2 shadow-lg shadow-emerald-600/30"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Call & Generate Summary</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Completed Summary & Memory Sync */}
          {step === 'COMPLETED' && generatedSummary && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Auto-Callback & Summary Completed!</h3>
                <p className="text-xs text-slate-300 font-mono">Missed call handled after 5s without intervention. Saved to persistent memory.</p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 text-sm">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Caller:</span>
                  <p className="font-bold text-white text-base">{generatedSummary.callerName} <span className="text-xs font-mono text-slate-400">({generatedSummary.phoneNumber})</span></p>
                </div>
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Gemma AI Summary:</span>
                  <p className="text-slate-200 mt-1 leading-relaxed">{generatedSummary.summary}</p>
                </div>
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Action Items & Deadlines Extracted:</span>
                  <div className="mt-1 space-y-1">
                    {generatedSummary.actionItems.map((act) => (
                      <div key={act.id} className="text-xs bg-slate-900 px-3 py-2 rounded-lg border border-slate-800 text-slate-200">
                        • {act.task} {act.deadline && <span className="text-cyan-400 font-mono ml-1">({act.deadline})</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25"
                >
                  Done & Return
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
