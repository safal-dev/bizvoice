// Nepal-localized mock data for BizDataVoice

// Nepali names pool
export const nepaliNames = [
  "Suman Shrestha",
  "Ramesh Adhikari",
  "Prakash Thapa",
  "Nabin Koirala",
  "Anisha Gurung",
  "Pooja Bhandari",
  "Bikash Maharjan",
  "Sunita Tamang",
  "Anil Karki",
  "Sabina Rai",
  "Deepak Pandey",
  "Nirmala Sharma",
  "Rajesh Basnet",
  "Kamala Poudel",
  "Suresh Magar",
];

// Nepal phone numbers (mobile format)
export const generateNepalPhone = () => {
  const prefixes = ["984", "985", "986", "980", "981", "982", "974", "975", "976"];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Math.floor(1000000 + Math.random() * 9000000);
  return `+977 ${prefix}${number}`;
};

// Pre-generated phone numbers for consistency
export const phoneNumbers = [
  "+977 9841234567",
  "+977 9807654321",
  "+977 9851122334",
  "+977 9862233445",
  "+977 9745566778",
  "+977 9856677889",
  "+977 9813344556",
  "+977 9824455667",
  "+977 9765544332",
  "+977 9876655443",
];

// Voice options localized for Nepal
export const voiceOptions = [
  {
    id: "nepali-male-professional",
    name: "Nepali – Male (Professional)",
    gender: "Male",
    accent: "Nepali",
    tone: "Professional",
    description: "Clear, confident voice ideal for business calls and formal communication.",
  },
  {
    id: "nepali-female-friendly",
    name: "Nepali – Female (Friendly)",
    gender: "Female",
    accent: "Nepali",
    tone: "Friendly",
    description: "Warm, approachable voice perfect for customer support and reminders.",
  },
  {
    id: "english-neutral-nepal",
    name: "English – Neutral (Nepal Accent)",
    gender: "Neutral",
    accent: "Nepal English",
    tone: "Professional",
    description: "Neutral English voice with subtle Nepali accent for international calls.",
  },
  {
    id: "nepali-female-professional",
    name: "Nepali – Female (Professional)",
    gender: "Female",
    accent: "Nepali",
    tone: "Professional",
    description: "Formal and clear voice suitable for official announcements.",
  },
  {
    id: "nepali-male-friendly",
    name: "Nepali – Male (Friendly)",
    gender: "Male",
    accent: "Nepali",
    tone: "Friendly",
    description: "Casual, helpful voice for everyday business interactions.",
  },
];

// Agent purposes
export const agentPurposes = [
  { id: "sales", label: "Sales", description: "Handle sales inquiries and lead qualification" },
  { id: "support", label: "Customer Support", description: "Assist with customer queries and issues" },
  { id: "reminder", label: "Reminders", description: "Send payment and appointment reminders" },
  { id: "survey", label: "Survey", description: "Conduct customer feedback surveys" },
  { id: "custom", label: "Custom", description: "Define your own agent behavior" },
];

// Sample agents
export const mockAgents = [
  {
    id: "agent-1",
    name: "Namaste Support",
    purpose: "support",
    voice: voiceOptions[1],
    status: "active" as const,
    assignedNumbers: 3,
    description: "Friendly customer support agent for handling inquiries and resolving issues.",
    instructions: "Greet customers respectfully. Listen carefully to their concerns. Provide helpful solutions. Always thank them for their patience.",
    createdAt: "2025-12-15T10:30:00+05:45",
    updatedAt: "2026-01-25T14:20:00+05:45",
  },
  {
    id: "agent-2",
    name: "Bikri Assistant",
    purpose: "sales",
    voice: voiceOptions[0],
    status: "active" as const,
    assignedNumbers: 2,
    description: "Professional sales agent for lead qualification and product inquiries.",
    instructions: "Introduce yourself politely. Ask about their needs. Present relevant offerings. Schedule follow-ups when appropriate.",
    createdAt: "2025-11-20T09:00:00+05:45",
    updatedAt: "2026-01-20T11:45:00+05:45",
  },
  {
    id: "agent-3",
    name: "Payment Reminder",
    purpose: "reminder",
    voice: voiceOptions[3],
    status: "active" as const,
    assignedNumbers: 5,
    description: "Automated reminder agent for due payments and important dates.",
    instructions: "Greet the customer by name. Politely remind them of the pending amount. Offer payment options. Thank them for their cooperation.",
    createdAt: "2026-01-05T15:00:00+05:45",
    updatedAt: "2026-01-28T09:30:00+05:45",
  },
  {
    id: "agent-4",
    name: "Survey Collector",
    purpose: "survey",
    voice: voiceOptions[4],
    status: "draft" as const,
    assignedNumbers: 0,
    description: "Friendly survey agent for collecting customer feedback.",
    instructions: "Thank them for their time. Ask questions clearly. Record their responses. Keep the call brief and respectful.",
    createdAt: "2026-01-22T08:00:00+05:45",
    updatedAt: "2026-01-22T08:00:00+05:45",
  },
];

// Sample campaigns - Nepal-specific use cases
export const mockCampaigns = [
  {
    id: "campaign-1",
    name: "School Fee Reminder – Magh",
    description: "Remind parents about upcoming school fee payments for Magh month.",
    agent: mockAgents[2],
    status: "running" as const,
    totalNumbers: 450,
    completedCalls: 312,
    successfulCalls: 285,
    scheduledAt: "2026-01-20T09:00:00+05:45",
    createdAt: "2026-01-18T10:30:00+05:45",
  },
  {
    id: "campaign-2",
    name: "Cooperative Loan Follow-up",
    description: "Follow up with members regarding pending loan installments.",
    agent: mockAgents[2],
    status: "completed" as const,
    totalNumbers: 180,
    completedCalls: 180,
    successfulCalls: 156,
    scheduledAt: "2026-01-10T10:00:00+05:45",
    createdAt: "2026-01-08T14:00:00+05:45",
  },
  {
    id: "campaign-3",
    name: "Real Estate Inquiry – Kathmandu",
    description: "Reach out to leads interested in property listings in Kathmandu Valley.",
    agent: mockAgents[1],
    status: "scheduled" as const,
    totalNumbers: 85,
    completedCalls: 0,
    successfulCalls: 0,
    scheduledAt: "2026-01-30T11:00:00+05:45",
    createdAt: "2026-01-26T16:00:00+05:45",
  },
  {
    id: "campaign-4",
    name: "Education Consultancy Leads",
    description: "Connect with students interested in abroad studies consultation.",
    agent: mockAgents[1],
    status: "paused" as const,
    totalNumbers: 220,
    completedCalls: 98,
    successfulCalls: 72,
    scheduledAt: "2026-01-15T09:30:00+05:45",
    createdAt: "2026-01-12T11:00:00+05:45",
  },
  {
    id: "campaign-5",
    name: "ISP Service Confirmation",
    description: "Confirm service activation and gather initial feedback from new subscribers.",
    agent: mockAgents[0],
    status: "draft" as const,
    totalNumbers: 150,
    completedCalls: 0,
    successfulCalls: 0,
    scheduledAt: null,
    createdAt: "2026-01-27T09:00:00+05:45",
  },
];

// Phone number records
export const mockPhoneRecords = [
  {
    id: "phone-1",
    number: "+977 9841234567",
    country: "Nepal",
    countryCode: "NP",
    type: "purchased" as const,
    status: "active" as const,
    assignedAgent: mockAgents[0],
    createdAt: "2025-10-15T10:00:00+05:45",
  },
  {
    id: "phone-2",
    number: "+977 9807654321",
    country: "Nepal",
    countryCode: "NP",
    type: "purchased" as const,
    status: "active" as const,
    assignedAgent: mockAgents[1],
    createdAt: "2025-11-20T14:30:00+05:45",
  },
  {
    id: "phone-3",
    number: "+977 9851122334",
    country: "Nepal",
    countryCode: "NP",
    type: "sip" as const,
    status: "active" as const,
    assignedAgent: mockAgents[2],
    createdAt: "2025-12-05T09:15:00+05:45",
  },
  {
    id: "phone-4",
    number: "+977 9862233445",
    country: "Nepal",
    countryCode: "NP",
    type: "purchased" as const,
    status: "inactive" as const,
    assignedAgent: null,
    createdAt: "2026-01-10T11:45:00+05:45",
  },
  {
    id: "phone-5",
    number: "+977 9745566778",
    country: "Nepal",
    countryCode: "NP",
    type: "sip" as const,
    status: "active" as const,
    assignedAgent: mockAgents[2],
    createdAt: "2026-01-22T16:00:00+05:45",
  },
];

// Call logs
export const mockCallLogs = [
  {
    id: "call-1",
    phoneNumber: "+977 9841567890",
    callerName: "Suman Shrestha",
    campaign: mockCampaigns[0],
    status: "received" as const,
    duration: 145,
    summary: "Customer confirmed fee payment for next week. Requested email reminder.",
    recordingUrl: "/recordings/call-1.mp3",
    timestamp: "2026-01-28T10:15:00+05:45",
  },
  {
    id: "call-2",
    phoneNumber: "+977 9807123456",
    callerName: "Ramesh Adhikari",
    campaign: mockCampaigns[0],
    status: "not_received" as const,
    duration: 0,
    summary: null,
    recordingUrl: null,
    timestamp: "2026-01-28T10:12:00+05:45",
  },
  {
    id: "call-3",
    phoneNumber: "+977 9851234567",
    callerName: "Prakash Thapa",
    campaign: mockCampaigns[0],
    status: "voicemail" as const,
    duration: 32,
    summary: "Left voicemail about pending school fee for Magh month.",
    recordingUrl: "/recordings/call-3.mp3",
    timestamp: "2026-01-28T10:08:00+05:45",
  },
  {
    id: "call-4",
    phoneNumber: "+977 9862345678",
    callerName: "Nabin Koirala",
    campaign: mockCampaigns[1],
    status: "received" as const,
    duration: 210,
    summary: "Discussed loan installment options. Customer will visit branch on Friday.",
    recordingUrl: "/recordings/call-4.mp3",
    timestamp: "2026-01-10T14:30:00+05:45",
  },
  {
    id: "call-5",
    phoneNumber: "+977 9745678901",
    callerName: "Anisha Gurung",
    campaign: mockCampaigns[3],
    status: "received" as const,
    duration: 180,
    summary: "Interested in Australia study package. Scheduled consultation for Monday.",
    recordingUrl: "/recordings/call-5.mp3",
    timestamp: "2026-01-15T11:45:00+05:45",
  },
  {
    id: "call-6",
    phoneNumber: "+977 9856789012",
    callerName: "Pooja Bhandari",
    campaign: mockCampaigns[0],
    status: "received" as const,
    duration: 95,
    summary: "Payment already completed via eSewa. Thanked for the reminder.",
    recordingUrl: "/recordings/call-6.mp3",
    timestamp: "2026-01-28T09:55:00+05:45",
  },
];

// Recent activity for dashboard
export const mockRecentActivity = [
  {
    id: "activity-1",
    type: "call" as const,
    title: "Call completed",
    description: "Suman Shrestha answered the school fee reminder call.",
    timestamp: "2026-01-28T10:15:00+05:45",
  },
  {
    id: "activity-2",
    type: "campaign" as const,
    title: "Campaign progressing",
    description: "School Fee Reminder – Magh reached 69% completion.",
    timestamp: "2026-01-28T10:00:00+05:45",
  },
  {
    id: "activity-3",
    type: "agent" as const,
    title: "Agent updated",
    description: "Payment Reminder agent instructions were refined.",
    timestamp: "2026-01-28T09:30:00+05:45",
  },
  {
    id: "activity-4",
    type: "number" as const,
    title: "Number added",
    description: "New SIP number +977 9745566778 connected successfully.",
    timestamp: "2026-01-27T16:00:00+05:45",
  },
  {
    id: "activity-5",
    type: "campaign" as const,
    title: "Campaign completed",
    description: "Cooperative Loan Follow-up finished with 87% success rate.",
    timestamp: "2026-01-10T18:30:00+05:45",
  },
];

// Dashboard stats
export const mockDashboardStats = {
  activeAgents: 3,
  totalAgents: 4,
  activeCampaigns: 2,
  totalCampaigns: 5,
  callsToday: 312,
  callsTrend: 12.5,
  successRate: 91.3,
  successTrend: 2.4,
};

// Weekly call volume data (for chart)
export const mockWeeklyCallVolume = [
  { day: "Sun", calls: 45, successful: 38 },
  { day: "Mon", calls: 120, successful: 108 },
  { day: "Tue", calls: 145, successful: 131 },
  { day: "Wed", calls: 98, successful: 89 },
  { day: "Thu", calls: 165, successful: 152 },
  { day: "Fri", calls: 132, successful: 119 },
  { day: "Sat", calls: 78, successful: 68 },
];

// Peak hours data
export const mockPeakHours = [
  { hour: "9AM", calls: 45 },
  { hour: "10AM", calls: 78 },
  { hour: "11AM", calls: 92 },
  { hour: "12PM", calls: 65 },
  { hour: "1PM", calls: 38 },
  { hour: "2PM", calls: 85 },
  { hour: "3PM", calls: 98 },
  { hour: "4PM", calls: 72 },
  { hour: "5PM", calls: 55 },
];

// Utility: Format date in Nepal format (DD MMM YYYY)
export const formatDateNST = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });
};

// Utility: Format time in NST
export const formatTimeNST = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kathmandu",
  });
};

// Utility: Format datetime in NST
export const formatDateTimeNST = (dateString: string): string => {
  return `${formatDateNST(dateString)} at ${formatTimeNST(dateString)} NST`;
};

// Utility: Format duration (seconds to readable)
export const formatDuration = (seconds: number): string => {
  if (seconds === 0) return "–";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
};

// Utility: Format currency in NPR
export const formatNPR = (amount: number): string => {
  return `Rs. ${amount.toLocaleString("en-NP")}`;
};
