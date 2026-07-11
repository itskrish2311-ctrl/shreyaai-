import React, { useState } from 'react';
import { Smartphone, Code, FileCode, CheckCircle2, Terminal, Copy, Shield, Cpu, Radio } from 'lucide-react';

export const AndroidBuildGuideView: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const manifestCode = `<uses-permission android:name="android.permission.READ_PHONE_STATE" />
<uses-permission android:name="android.permission.READ_CALL_LOG" />
<uses-permission android:name="android.permission.PROCESS_OUTGOING_CALLS" />
<uses-permission android:name="android.permission.ANSWER_PHONE_CALLS" />
<uses-permission android:name="android.permission.CALL_PHONE" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE_MICROPHONE" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />`;

  const serviceCode = `class CallMonitorService : Service() {
    private val telephonyManager by lazy { getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager }
    private val callbackHandler = Handler(Looper.getMainLooper())

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForeground(1001, createNotification())
        registerTelephonyCallback()
        return START_STICKY
    }

    private fun registerTelephonyCallback() {
        telephonyManager.registerTelephonyCallback(mainExecutor, object : TelephonyCallback(), TelephonyCallback.CallStateListener {
            override fun onCallStateChanged(state: Int) {
                when (state) {
                    TelephonyManager.CALL_STATE_RINGING -> {
                        // Incoming call detected
                    }
                    TelephonyManager.CALL_STATE_IDLE -> {
                        // Check if missed call -> Trigger 5s automatic callback
                        triggerAutoCallbackWorkflow()
                    }
                }
            }
        })
    }

    private fun triggerAutoCallbackWorkflow() {
        callbackHandler.postDelayed({
            // Initiate outbound callback using Android TelecomManager
            val telecomManager = getSystemService(Context.TELECOM_SERVICE) as TelecomManager
            val uri = Uri.fromParts("tel", "+919876543210", null)
            val extras = Bundle().apply {
                putBoolean(TelecomManager.EXTRA_START_CALL_WITH_SPEAKERPHONE, true)
            }
            if (ActivityCompat.checkSelfPermission(this, Manifest.permission.CALL_PHONE) == PackageManager.PERMISSION_GRANTED) {
                telecomManager.placeCall(uri, extras)
            }
        }, 5000) // 5 seconds exact delay without user intervention
    }
}`;

  const gemmaCode = `class GemmaEngine @Inject constructor(@ApplicationContext private val context: Context) {
    private var llmInference: LlmInference? = null

    fun initializeModel() {
        val modelPath = File(context.filesDir, "gemma-2b-it-cpu-int4.bin").absolutePath
        val options = LlmInference.LlmInferenceOptions.builder()
            .setModelPath(modelPath)
            .setMaxTokens(512)
            .setTemperature(0.7f)
            .build()
        llmInference = LlmInference.createFromOptions(context, options)
    }

    fun generateSummary(transcript: String): String {
        val prompt = "<start_of_turn>user\\nSummarize this missed call transcript, extract action items and deadlines:\\n\$transcript<end_of_turn>\\n<start_of_turn>model\\n"
        return llmInference?.generateResponse(prompt) ?: "Summary unavailable"
    }
}`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 p-6 sm:p-8 rounded-3xl border border-slate-700/60 shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs">
          <Smartphone className="w-4 h-4" />
          <span>Android Production APK Deployment Guide</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Building & Deploying Shreya AI on Krishna's Android Phone
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Shreya AI is architected as a native Android application using Kotlin, Jetpack Compose, Hilt, MediaPipe LLM Inference (Gemma 2B Q4), Whisper.cpp (STT), and Android Telecom Manager for automatic missed call detection and 5-second automatic callbacks.
        </p>
      </div>

      {/* Step by Step Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-mono font-bold">
            01
          </div>
          <h3 className="font-bold text-white text-base">Clone & Open in Android Studio</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Open Android Studio (Ladybug or newer), select "Open an Existing Project", and point to the Kotlin Android root workspace folder.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 font-mono font-bold">
            02
          </div>
          <h3 className="font-bold text-white text-base">Download Offline Models</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Place <code className="text-teal-300 font-mono">gemma-2b-it-cpu-int4.bin</code> (1.4GB) and <code className="text-teal-300 font-mono">whisper-tiny.en.bin</code> (74MB) into <code className="text-slate-300 font-mono">/assets/models/</code>.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-mono font-bold">
            03
          </div>
          <h3 className="font-bold text-white text-base">Compile & Install APK</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Build signed release APK (`./gradlew assembleRelease`) and flash onto device. Grant Phone, Call Log, and Microphone permissions.
          </p>
        </div>
      </div>

      {/* Code Snippets Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Code className="w-5 h-5 text-cyan-400" />
          <span>Core Android Kotlin Implementation Blueprints</span>
        </h2>

        {/* 1. AndroidManifest.xml */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-5 py-3.5 bg-slate-800/90 border-b border-slate-700/60 flex items-center justify-between">
            <span className="text-xs font-mono text-cyan-300 flex items-center">
              <FileCode className="w-4 h-4 mr-2" /> AndroidManifest.xml (Telephony & Call Permissions)
            </span>
            <button
              onClick={() => handleCopy(manifestCode, 'manifest')}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs text-slate-200 font-mono transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedSection === 'manifest' ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="p-5 font-mono text-xs text-slate-300 overflow-x-auto bg-slate-950/80 leading-relaxed">
            {manifestCode}
          </pre>
        </div>

        {/* 2. CallMonitorService.kt */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-5 py-3.5 bg-slate-800/90 border-b border-slate-700/60 flex items-center justify-between">
            <span className="text-xs font-mono text-teal-300 flex items-center">
              <FileCode className="w-4 h-4 mr-2" /> CallMonitorService.kt (5s Automatic Callback Workflow)
            </span>
            <button
              onClick={() => handleCopy(serviceCode, 'service')}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs text-slate-200 font-mono transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedSection === 'service' ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="p-5 font-mono text-xs text-slate-300 overflow-x-auto bg-slate-950/80 leading-relaxed">
            {serviceCode}
          </pre>
        </div>

        {/* 3. GemmaEngine.kt */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-5 py-3.5 bg-slate-800/90 border-b border-slate-700/60 flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-300 flex items-center">
              <FileCode className="w-4 h-4 mr-2" /> GemmaEngine.kt (MediaPipe Offline LLM Inference)
            </span>
            <button
              onClick={() => handleCopy(gemmaCode, 'gemma')}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs text-slate-200 font-mono transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedSection === 'gemma' ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="p-5 font-mono text-xs text-slate-300 overflow-x-auto bg-slate-950/80 leading-relaxed">
            {gemmaCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
