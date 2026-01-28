// Mock Data for BizDataVoice

export interface Agent {
  id: string;
  name: string;
  purpose: 'sales' | 'support' | 'reminder' | 'survey' | 'custom';
  description: string;
  voiceId: string;
  voiceName: string;
  status: 'draft' | 'active';
  assignedNumbers: number;
  createdAt: string;
  updatedAt: string;
}

export interface PhoneNumber {
  id: string;
  number: string;
  country: string;
  countryCode: string;
  type: 'purchased' | 'sip';
  status: 'active' | 'inactive';
  assignedAgentId: string | null;
  assignedAgentName: string | null;
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  agentId: string;
  agentName: string;
  totalNumbers: number;
  completedCalls: number;
  status: 'draft' | 'scheduled' | 'running' | 'completed' | 'paused';
  scheduledAt: string | null;
  createdAt: string;
  successRate: number;
}

export interface Call {
  id: string;
  campaignId: string;
  phoneNumber: string;
  status: 'received' | 'not_received' | 'voicemail' | 'busy' | 'failed';
  duration: number; // in seconds
  summary: string;
  recordingUrl: string | null;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  type: 'call' | 'campaign' | 'agent';
  title: string;
  description: string;
  status: 'success' | 'warning' | 'error' | 'info';
  timestamp: string;
}

export interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
  previewUrl: string;
}

// Mock Agents
export const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Sales Pro',
    purpose: 'sales',
    description: 'Outbound sales agent for lead qualification and appointment setting.',
    voiceId: 'v1',
    voiceName: 'Alex',
    status: 'active',
    assignedNumbers: 3,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '2',
    name: 'Support Helper',
    purpose: 'support',
    description: 'Inbound support agent for handling customer inquiries and issues.',
    voiceId: 'v2',
    voiceName: 'Sarah',
    status: 'active',
    assignedNumbers: 2,
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-18T11:00:00Z',
  },
  {
    id: '3',
    name: 'Appointment Reminder',
    purpose: 'reminder',
    description: 'Automated appointment reminder calls with confirmation.',
    voiceId: 'v3',
    voiceName: 'Emma',
    status: 'draft',
    assignedNumbers: 0,
    createdAt: '2024-01-22T08:00:00Z',
    updatedAt: '2024-01-22T08:00:00Z',
  },
  {
    id: '4',
    name: 'Customer Survey',
    purpose: 'survey',
    description: 'Post-service satisfaction survey agent.',
    voiceId: 'v1',
    voiceName: 'Alex',
    status: 'active',
    assignedNumbers: 1,
    createdAt: '2024-01-05T12:00:00Z',
    updatedAt: '2024-01-19T16:00:00Z',
  },
];

// Mock Phone Numbers
export const mockPhoneNumbers: PhoneNumber[] = [
  {
    id: '1',
    number: '+1 (415) 555-0123',
    country: 'United States',
    countryCode: 'US',
    type: 'purchased',
    status: 'active',
    assignedAgentId: '1',
    assignedAgentName: 'Sales Pro',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: '2',
    number: '+1 (212) 555-0456',
    country: 'United States',
    countryCode: 'US',
    type: 'purchased',
    status: 'active',
    assignedAgentId: '1',
    assignedAgentName: 'Sales Pro',
    createdAt: '2024-01-11T10:00:00Z',
  },
  {
    id: '3',
    number: '+44 20 7946 0958',
    country: 'United Kingdom',
    countryCode: 'GB',
    type: 'sip',
    status: 'active',
    assignedAgentId: '2',
    assignedAgentName: 'Support Helper',
    createdAt: '2024-01-12T11:00:00Z',
  },
  {
    id: '4',
    number: '+1 (800) 555-0789',
    country: 'United States',
    countryCode: 'US',
    type: 'purchased',
    status: 'inactive',
    assignedAgentId: null,
    assignedAgentName: null,
    createdAt: '2024-01-08T14:00:00Z',
  },
  {
    id: '5',
    number: '+49 30 123456',
    country: 'Germany',
    countryCode: 'DE',
    type: 'sip',
    status: 'active',
    assignedAgentId: '4',
    assignedAgentName: 'Customer Survey',
    createdAt: '2024-01-15T09:00:00Z',
  },
];

// Mock Campaigns
export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Q1 Sales Outreach',
    description: 'Initial outreach to qualified leads from trade show.',
    agentId: '1',
    agentName: 'Sales Pro',
    totalNumbers: 500,
    completedCalls: 423,
    status: 'running',
    scheduledAt: null,
    createdAt: '2024-01-18T09:00:00Z',
    successRate: 72,
  },
  {
    id: '2',
    name: 'Customer Satisfaction Survey',
    description: 'Monthly satisfaction survey for recent customers.',
    agentId: '4',
    agentName: 'Customer Survey',
    totalNumbers: 200,
    completedCalls: 200,
    status: 'completed',
    scheduledAt: null,
    createdAt: '2024-01-10T08:00:00Z',
    successRate: 85,
  },
  {
    id: '3',
    name: 'Appointment Confirmations',
    description: 'Confirm upcoming appointments for next week.',
    agentId: '3',
    agentName: 'Appointment Reminder',
    totalNumbers: 150,
    completedCalls: 0,
    status: 'scheduled',
    scheduledAt: '2024-01-25T10:00:00Z',
    createdAt: '2024-01-22T14:00:00Z',
    successRate: 0,
  },
  {
    id: '4',
    name: 'Product Launch Announcement',
    description: 'Notify existing customers about new product launch.',
    agentId: '1',
    agentName: 'Sales Pro',
    totalNumbers: 1000,
    completedCalls: 0,
    status: 'draft',
    scheduledAt: null,
    createdAt: '2024-01-21T11:00:00Z',
    successRate: 0,
  },
  {
    id: '5',
    name: 'Support Follow-up',
    description: 'Follow up with customers who had support tickets.',
    agentId: '2',
    agentName: 'Support Helper',
    totalNumbers: 75,
    completedCalls: 50,
    status: 'paused',
    scheduledAt: null,
    createdAt: '2024-01-19T15:00:00Z',
    successRate: 68,
  },
];

// Mock Calls
export const mockCalls: Call[] = [
  {
    id: '1',
    campaignId: '1',
    phoneNumber: '+1 (555) 123-4567',
    status: 'received',
    duration: 245,
    summary: 'Customer expressed interest in the product. Scheduled a follow-up demo for next Tuesday.',
    recordingUrl: '/mock-recording.mp3',
    createdAt: '2024-01-23T10:30:00Z',
  },
  {
    id: '2',
    campaignId: '1',
    phoneNumber: '+1 (555) 234-5678',
    status: 'voicemail',
    duration: 32,
    summary: 'Left voicemail with callback number and brief product introduction.',
    recordingUrl: '/mock-recording.mp3',
    createdAt: '2024-01-23T10:25:00Z',
  },
  {
    id: '3',
    campaignId: '1',
    phoneNumber: '+1 (555) 345-6789',
    status: 'not_received',
    duration: 0,
    summary: 'Call not answered after 4 attempts.',
    recordingUrl: null,
    createdAt: '2024-01-23T10:20:00Z',
  },
  {
    id: '4',
    campaignId: '2',
    phoneNumber: '+1 (555) 456-7890',
    status: 'received',
    duration: 180,
    summary: 'Customer rated service 4/5. Mentioned appreciation for quick response times.',
    recordingUrl: '/mock-recording.mp3',
    createdAt: '2024-01-22T14:00:00Z',
  },
  {
    id: '5',
    campaignId: '1',
    phoneNumber: '+1 (555) 567-8901',
    status: 'received',
    duration: 312,
    summary: 'Detailed conversation about pricing. Customer requested proposal via email.',
    recordingUrl: '/mock-recording.mp3',
    createdAt: '2024-01-23T10:15:00Z',
  },
];

// Mock Activity Feed
export const mockActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'call',
    title: 'Call Completed',
    description: '+1 (555) 123-4567 - Demo scheduled',
    status: 'success',
    timestamp: '2024-01-23T10:30:00Z',
  },
  {
    id: '2',
    type: 'campaign',
    title: 'Campaign Running',
    description: 'Q1 Sales Outreach - 84% complete',
    status: 'info',
    timestamp: '2024-01-23T10:00:00Z',
  },
  {
    id: '3',
    type: 'call',
    title: 'Voicemail Left',
    description: '+1 (555) 234-5678',
    status: 'warning',
    timestamp: '2024-01-23T10:25:00Z',
  },
  {
    id: '4',
    type: 'agent',
    title: 'Agent Updated',
    description: 'Sales Pro - Voice changed to Alex',
    status: 'info',
    timestamp: '2024-01-22T16:00:00Z',
  },
  {
    id: '5',
    type: 'campaign',
    title: 'Campaign Completed',
    description: 'Customer Satisfaction Survey - 85% success rate',
    status: 'success',
    timestamp: '2024-01-22T18:00:00Z',
  },
  {
    id: '6',
    type: 'call',
    title: 'Call Failed',
    description: '+1 (555) 345-6789 - No answer',
    status: 'error',
    timestamp: '2024-01-23T10:20:00Z',
  },
];

// Mock Voices
export const mockVoices: Voice[] = [
  {
    id: 'v1',
    name: 'Alex',
    gender: 'male',
    accent: 'American',
    previewUrl: '/mock-voice-alex.mp3',
  },
  {
    id: 'v2',
    name: 'Sarah',
    gender: 'female',
    accent: 'American',
    previewUrl: '/mock-voice-sarah.mp3',
  },
  {
    id: 'v3',
    name: 'Emma',
    gender: 'female',
    accent: 'British',
    previewUrl: '/mock-voice-emma.mp3',
  },
  {
    id: 'v4',
    name: 'James',
    gender: 'male',
    accent: 'British',
    previewUrl: '/mock-voice-james.mp3',
  },
  {
    id: 'v5',
    name: 'Sofia',
    gender: 'female',
    accent: 'Spanish',
    previewUrl: '/mock-voice-sofia.mp3',
  },
  {
    id: 'v6',
    name: 'Max',
    gender: 'male',
    accent: 'Australian',
    previewUrl: '/mock-voice-max.mp3',
  },
];

// Dashboard Stats
export const mockDashboardStats = {
  activeAgents: 3,
  activeCampaigns: 2,
  totalCallsToday: 127,
  callsTrend: 12, // percentage increase
  successRate: 74,
  successRateTrend: 3, // percentage increase
};

// Chart Data - Call Volume (Last 7 days)
export const mockCallVolumeData = [
  { date: 'Mon', calls: 85 },
  { date: 'Tue', calls: 120 },
  { date: 'Wed', calls: 95 },
  { date: 'Thu', calls: 145 },
  { date: 'Fri', calls: 130 },
  { date: 'Sat', calls: 45 },
  { date: 'Sun', calls: 28 },
];

// Chart Data - Success Rate Trend
export const mockSuccessRateData = [
  { date: 'Mon', rate: 68 },
  { date: 'Tue', rate: 72 },
  { date: 'Wed', rate: 70 },
  { date: 'Thu', rate: 75 },
  { date: 'Fri', rate: 78 },
  { date: 'Sat', rate: 74 },
  { date: 'Sun', rate: 74 },
];

// Countries for phone number selection
export const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸', prefix: '+1' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', prefix: '+44' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', prefix: '+1' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', prefix: '+61' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', prefix: '+49' },
  { code: 'FR', name: 'France', flag: '🇫🇷', prefix: '+33' },
];

// Available numbers for purchase (mock)
export const availableNumbers = [
  { number: '+1 (415) 555-0199', type: 'local', price: 1.00 },
  { number: '+1 (415) 555-0200', type: 'local', price: 1.00 },
  { number: '+1 (800) 555-0150', type: 'toll-free', price: 2.00 },
  { number: '+1 (888) 555-0175', type: 'toll-free', price: 2.00 },
  { number: '+1 (415) 555-0250', type: 'mobile', price: 1.50 },
];

// Helper to get country flag
export const getCountryFlag = (countryCode: string): string => {
  const country = countries.find(c => c.code === countryCode);
  return country?.flag || '🌐';
};

// Helper to format duration
export const formatDuration = (seconds: number): string => {
  if (seconds === 0) return '-';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Helper to format date
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

// Helper to format time ago
export const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};
