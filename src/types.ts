export type CallPriority = 'URGENT' | 'HIGH' | 'NORMAL' | 'LOW';

export interface ActionItem {
  id: string;
  task: string;
  completed: boolean;
  deadline?: string;
}

export interface CallLog {
  id: string;
  callerName: string;
  phoneNumber: string;
  relationship: string;
  timestamp: string;
  durationSeconds: number;
  status: 'MISSED' | 'HANDLED_BY_SHREYA' | 'CALLBACK_COMPLETED' | 'REJECTED';
  priority: CallPriority;
  callbackRequired: boolean;
  transcript: {
    sender: 'SHREYA' | 'CALLER';
    text: string;
    timestamp: string;
  }[];
  summary: string;
  actionItems: ActionItem[];
  deadlines: string[];
  followUp: string;
  audioDuration?: string;
}

export interface MemoryItem {
  id: string;
  person: string;
  relationship: string;
  phone: string;
  previousConversationsCount: number;
  lastContactDate: string;
  tasks: string[];
  importantFacts: string[];
  priority: CallPriority;
  historySummary: string;
  searchIndex: string[];
}

export interface SystemLog {
  id: string;
  timestamp: string;
  subsystem: 'TELEPHONY' | 'WHISPER' | 'GEMMA' | 'MEMORY' | 'CALLBACK' | 'SERVICE';
  level: 'INFO' | 'WARN' | 'SUCCESS' | 'ERROR';
  message: string;
}

export interface AppSettings {
  speechSpeed: number; // 0.8 to 1.5
  voiceType: string; // 'en-IN-Neural2-A', 'en-US-Standard-C'
  autoCallbackDelaySeconds: number; // 5 to 60
  summaryStyle: 'CONCISE' | 'DETAILED' | 'BULLET_POINTS';
  offlineModel: string; // 'Gemma 2B IT (MediaPipe Q4_K)'
  whisperModel: string; // 'Whisper.cpp tiny.en (Q5_K)'
  memoryRetentionDays: number;
  notificationsEnabled: boolean;
  debugMode: boolean;
  developerOptions: boolean;
}
