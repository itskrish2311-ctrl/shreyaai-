import { CallLog, MemoryItem, SystemLog, AppSettings } from '../types';

export const INITIAL_SETTINGS: AppSettings = {
  speechSpeed: 1.0,
  voiceType: 'en-IN-Neural2-A (Indian English)',
  autoCallbackDelaySeconds: 10,
  summaryStyle: 'DETAILED',
  offlineModel: 'Gemma 2B IT (MediaPipe Q4_K - 1.4GB)',
  whisperModel: 'Whisper.cpp tiny.en (Q5_K - 74MB)',
  memoryRetentionDays: 365,
  notificationsEnabled: true,
  debugMode: true,
  developerOptions: false,
};

export const INITIAL_CALL_LOGS: CallLog[] = [
  {
    id: 'call-101',
    callerName: 'Vikram Patel',
    phoneNumber: '+91 98765 43210',
    relationship: 'Lead Architect / Co-Founder',
    timestamp: 'Today, 11:42 AM',
    durationSeconds: 78,
    status: 'HANDLED_BY_SHREYA',
    priority: 'URGENT',
    callbackRequired: true,
    transcript: [
      { sender: 'SHREYA', text: 'Hello. This is Shreya. Krishna\'s AI assistant. Krishna is currently unavailable in the lab. May I take a message?', timestamp: '11:42:02' },
      { sender: 'CALLER', text: 'Hi Shreya, this is Vikram. We need Krishna to review the Kubernetes cluster migration manifest before 3 PM today. Production staging deploy is blocked.', timestamp: '11:42:25' },
      { sender: 'SHREYA', text: 'I have noted that. Kubernetes cluster migration manifest review before 3 PM. I will notify Krishna immediately. Is there any specific repository or PR link?', timestamp: '11:42:48' },
      { sender: 'CALLER', text: 'Yes, PR #409 on GitHub. Thanks Shreya!', timestamp: '11:43:10' }
    ],
    summary: 'Vikram Patel called urgently regarding a blocked production staging deploy requiring Krishna to review GitHub PR #409 for the Kubernetes cluster migration before 3:00 PM today.',
    actionItems: [
      { id: 'act-1', task: 'Review Kubernetes migration manifest GitHub PR #409', completed: false, deadline: 'Today, 3:00 PM' },
      { id: 'act-2', task: 'Send confirmation ping to Vikram on Slack', completed: false }
    ],
    deadlines: ['Today at 3:00 PM'],
    followUp: 'Call back Vikram or message him on Slack after PR review is complete.',
    audioDuration: '1m 18s'
  },
  {
    id: 'call-102',
    callerName: 'Dr. Ananya Sharma',
    phoneNumber: '+91 94123 88990',
    relationship: 'Dentist / Healthcare',
    timestamp: 'Today, 09:15 AM',
    durationSeconds: 52,
    status: 'CALLBACK_COMPLETED',
    priority: 'NORMAL',
    callbackRequired: false,
    transcript: [
      { sender: 'SHREYA', text: 'Hello. This is Shreya. Krishna\'s AI assistant. Krishna is currently in a meeting. How may I assist you?', timestamp: '09:15:05' },
      { sender: 'CALLER', text: 'Hello Shreya, this is Dr. Ananya. Confirming Krishna\'s dental checkup appointment tomorrow at 10:00 AM at Green Park clinic.', timestamp: '09:15:35' },
      { sender: 'SHREYA', text: 'Thank you Dr. Ananya. I have recorded Krishna\'s appointment for tomorrow at 10:00 AM at Green Park clinic and added it to his calendar reminder.', timestamp: '09:15:55' }
    ],
    summary: 'Dr. Ananya Sharma confirmed Krishna\'s dental checkup appointment for tomorrow at 10:00 AM at Green Park clinic.',
    actionItems: [
      { id: 'act-3', task: 'Attend dental checkup at Green Park clinic', completed: true, deadline: 'Tomorrow, 10:00 AM' }
    ],
    deadlines: ['Tomorrow, 10:00 AM'],
    followUp: 'No further action required. Calendar event auto-synced.',
    audioDuration: '0m 52s'
  },
  {
    id: 'call-103',
    callerName: 'Rohan Mehra',
    phoneNumber: '+91 97111 22334',
    relationship: 'College Alumni Friend',
    timestamp: 'Yesterday, 07:30 PM',
    durationSeconds: 45,
    status: 'HANDLED_BY_SHREYA',
    priority: 'LOW',
    callbackRequired: true,
    transcript: [
      { sender: 'SHREYA', text: 'Hello. This is Shreya. Krishna\'s AI assistant. Krishna is offline for the evening. May I take a message?', timestamp: '19:30:02' },
      { sender: 'CALLER', text: 'Hey Shreya! Just checking if Krishna is joining the weekend football turf match this Saturday at 6 PM.', timestamp: '19:30:25' },
      { sender: 'SHREYA', text: 'I have logged your invitation for the football turf match this Saturday at 6 PM. Krishna will review and get back to you.', timestamp: '19:30:45' }
    ],
    summary: 'Rohan Mehra invited Krishna to a weekend football turf match this Saturday at 6:00 PM.',
    actionItems: [
      { id: 'act-4', task: 'Confirm football match availability with Rohan', completed: false, deadline: 'Saturday, 12:00 PM' }
    ],
    deadlines: ['Saturday, 6:00 PM'],
    followUp: 'Remind Krishna regarding weekend football match.',
    audioDuration: '0m 45s'
  }
];

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    person: 'Vikram Patel',
    relationship: 'Lead Architect / Co-Founder',
    phone: '+91 98765 43210',
    previousConversationsCount: 14,
    lastContactDate: 'Today, 11:42 AM',
    tasks: ['Review Kubernetes migration manifest GitHub PR #409 (Deadline: Today 3 PM)'],
    importantFacts: ['Prefers async Slack comms before 11 AM', 'Working on cloud native migration infrastructure', 'Based in Bangalore timezone (IST)'],
    priority: 'URGENT',
    historySummary: 'Frequent collaborator on cloud infrastructure, DevOps pipelines, and offline AI architecture. Highly technical and time-sensitive.',
    searchIndex: ['vikram', 'patel', 'architect', 'kubernetes', 'devops', 'pr #409', 'cloud']
  },
  {
    id: 'mem-2',
    person: 'Dr. Ananya Sharma',
    relationship: 'Dentist / Healthcare Provider',
    phone: '+91 94123 88990',
    previousConversationsCount: 5,
    lastContactDate: 'Today, 09:15 AM',
    tasks: ['Dental checkup tomorrow at 10:00 AM at Green Park clinic'],
    importantFacts: ['Green Park clinic branch', 'Prefers 24-hour advance confirmation'],
    priority: 'NORMAL',
    historySummary: 'Manages routine healthcare appointments and dental scheduling for Krishna.',
    searchIndex: ['ananya', 'sharma', 'dentist', 'clinic', 'green park', 'appointment', 'health']
  },
  {
    id: 'mem-3',
    person: 'Rohan Mehra',
    relationship: 'College Alumni Friend',
    phone: '+91 97111 22334',
    previousConversationsCount: 22,
    lastContactDate: 'Yesterday, 07:30 PM',
    tasks: ['Reply to Rohan regarding Saturday 6 PM football turf match'],
    importantFacts: ['School friend from Delhi', 'Enjoys weekend sports and gaming'],
    priority: 'LOW',
    historySummary: 'Long-time friend coordinating weekend social activities and casual hangouts.',
    searchIndex: ['rohan', 'mehra', 'friend', 'football', 'turf', 'weekend', 'sport']
  },
  {
    id: 'mem-4',
    person: 'Meera Nair',
    relationship: 'Venture Capitalist / Investor',
    phone: '+91 98112 55667',
    previousConversationsCount: 8,
    lastContactDate: '3 days ago',
    tasks: ['Send Q2 AI OS prototype demo video by Friday'],
    importantFacts: ['Interested in edge AI operating systems and offline assistant tech', 'Met at TechSparks 2025'],
    priority: 'HIGH',
    historySummary: 'Key investor evaluating Shreya AI seed round and hardware integration roadmap.',
    searchIndex: ['meera', 'nair', 'investor', 'vc', 'prototype', 'demo', 'seed round', 'ai os']
  }
];

export const INITIAL_SYSTEM_LOGS: SystemLog[] = [
  {
    id: 'log-1',
    timestamp: '11:42:01',
    subsystem: 'TELEPHONY',
    level: 'INFO',
    message: 'Missed call detected from Vikram Patel (+91 98765 43210). Triggering callback countdown (10s).'
  },
  {
    id: 'log-2',
    timestamp: '11:42:11',
    subsystem: 'CALLBACK',
    level: 'SUCCESS',
    message: 'Telecom API outbound call connected successfully. Audio stream initialized.'
  },
  {
    id: 'log-3',
    timestamp: '11:42:15',
    subsystem: 'WHISPER',
    level: 'INFO',
    message: 'Whisper.cpp tiny.en model processing speech stream (chunk size: 512ms, latency: 42ms).'
  },
  {
    id: 'log-4',
    timestamp: '11:42:49',
    subsystem: 'GEMMA',
    level: 'SUCCESS',
    message: 'MediaPipe Gemma 2B inference completed (tokens generated: 84, speed: 28.4 tok/sec).'
  },
  {
    id: 'log-5',
    timestamp: '11:43:12',
    subsystem: 'MEMORY',
    level: 'SUCCESS',
    message: 'Extracted task & action item: "Review Kubernetes migration manifest PR #409". Saved to persistent memory vector index.'
  },
  {
    id: 'log-6',
    timestamp: '11:43:15',
    subsystem: 'SERVICE',
    level: 'SUCCESS',
    message: 'Push notification dispatched to Krishna: "Urgent call summary from Vikram Patel".'
  }
];
