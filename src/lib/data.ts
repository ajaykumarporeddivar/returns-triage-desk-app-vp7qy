import {
  DemoUser,
  ReturnRequest,
  ReportSummary,
  RecentActivityItem,
  ReturnRequestStatus,
  OverallReason,
  RequestedAction,
  ReturnPriority,
} from './types';

// Helper to generate realistic dates
const getDate = (daysAgo: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

export const DEMO_USER: DemoUser = {
  id: 'usr_001',
  name: 'Marcus Webb',
  email: 'marcus.webb@example.com',
  role: 'Operations Manager',
  plan: 'Pro Plan',
  avatar: 'MW',
  joinedAt: '2023-01-15T10:00:00Z',
};

export const MOCK_RETURN_REQUESTS: ReturnRequest[] = [
  {
    id: 'ret_001',
    createdAt: getDate(10),
    updatedAt: getDate(1),
    orderId: '#SHOPIFY1001',
    customerName: 'Aisha Rahman',
    customerEmail: 'aisha.r@example.com',
    overallReason: 'damaged',
    requestedAction: 'refund',
    products: [
      { name: 'Ceramic Coffee Mug (Set of 2)', quantity: 1, itemReason: 'One mug arrived shattered', pricePerUnit: 24.99 },
    ],
    status: 'pending',
    value: 24.99,
    priority: 'high',
  },
  {
    id: 'ret_002',
    createdAt: getDate(12),
    updatedAt: getDate(2),
    orderId: '#SHOPIFY1002',
    customerName: 'Ethan White',
    customerEmail: 'ethan.w@example.com',
    overallReason: 'wrong_item',
    requestedAction: 'exchange',
    products: [
      { name: 'Wireless Bluetooth Headphones', quantity: 1, itemReason: 'Received black instead of silver', pricePerUnit: 79.99 },
    ],
    status: 'approved',
    value: 79.99,
    priority: 'medium',
  },
  {
    id: 'ret_003',
    createdAt: getDate(8),
    updatedAt: getDate(0),
    orderId: '#SHOPIFY1003',
    customerName: 'Sophia Lee',
    customerEmail: 'sophia.l@example.com',
    overallReason: 'changed_mind',
    requestedAction: 'store_credit',
    products: [
      { name: 'Luxury Scented Candle', quantity: 1, itemReason: 'Scent was not as expected', pricePerUnit: 38.50 },
    ],
    status: 'processed',
    value: 38.50,
    priority: 'low',
  },
  {
    id: 'ret_004',
    createdAt: getDate(15),
    updatedAt: getDate(3),
    orderId: '#SHOPIFY1004',
    customerName: 'Liam Johnson',
    customerEmail: 'liam.j@example.com',
    overallReason: 'defective',
    requestedAction: 'refund',
    products: [
      { name: 'Ergonomic Office Chair', quantity: 1, itemReason: 'Wheel broke after 2 weeks', pricePerUnit: 189.99 },
    ],
    status: 'escalated',
    value: 189.99,
    priority: 'high',
  },
  {
    id: 'ret_005',
    createdAt: getDate(5),
    updatedAt: getDate(0),
    orderId: '#SHOPIFY1005',
    customerName: 'Olivia Martinez',
    customerEmail: 'olivia.m@example.com',
    overallReason: 'too_large',
    requestedAction: 'exchange',
    products: [
      { name: 'Women\'s Winter Jacket', quantity: 1, itemReason: 'Size M too large, need S', pricePerUnit: 119.00 },
    ],
    status: 'pending',
    value: 119.00,
    priority: 'medium',
  },
  {
    id: 'ret_006',
    createdAt: getDate(20),
    updatedAt: getDate(7),
    orderId: '#SHOPIFY1006',
    customerName: 'Noah Brown',
    customerEmail: 'noah.b@example.com',
    overallReason: 'wrong_item',
    requestedAction: 'store_credit',
    products: [
      { name: 'Premium Espresso Beans', quantity: 2, itemReason: 'Received whole bean instead of ground', pricePerUnit: 18.00 },
    ],
    status: 'rejected',
    value: 36.00,
    priority: 'low',
  },
];

export const MOCK_REPORTS: ReportSummary[] = [
  {
    id: 'rep_001',
    createdAt: getDate(30),
    updatedAt: getDate(1),
    period: 'Last 30 Days',
    totalReturns: 158,
    totalValueProcessed: 12890.50,
    refundRate: 0.28, // 28% of returns resulted in refunds
    avgProcessingTimeHours: 24.5,
    status: 'generated',
  },
  {
    id: 'rep_002',
    createdAt: getDate(60),
    updatedAt: getDate(7),
    period: 'Quarter Q1 2024',
    totalReturns: 480,
    totalValueProcessed: 38700.75,
    refundRate: 0.31,
    avgProcessingTimeHours: 28.1,
    status: 'generated',
  },
  {
    id: 'rep_003',
    createdAt: getDate(90),
    updatedAt: getDate(14),
    period: 'Last 90 Days',
    totalReturns: 450,
    totalValueProcessed: 35500.20,
    refundRate: 0.29,
    avgProcessingTimeHours: 26.0,
    status: 'generated',
  },
  {
    id: 'rep_004',
    createdAt: getDate(1),
    updatedAt: getDate(0),
    period: 'Last 7 Days',
    totalReturns: 35,
    totalValueProcessed: 2800.15,
    refundRate: 0.25,
    avgProcessingTimeHours: 22.0,
    status: 'draft',
  },
  {
    id: 'rep_005',
    createdAt: getDate(120),
    updatedAt: getDate(21),
    period: 'Year To Date 2024',
    totalReturns: 1250,
    totalValueProcessed: 98120.90,
    refundRate: 0.30,
    avgProcessingTimeHours: 27.5,
    status: 'generated',
  },
  {
    id: 'rep_006',
    createdAt: getDate(180),
    updatedAt: getDate(30),
    period: 'Quarter Q4 2023',
    totalReturns: 510,
    totalValueProcessed: 42300.60,
    refundRate: 0.33,
    avgProcessingTimeHours: 29.8,
    status: 'generated',
  },
];


export const STATS = {
  totalReturnsProcessed: '1,284',
  pendingReturnsValue: '$2,847.50',
  avgProcessingTimeHours: '26.4h',
  refundRate: '29.1%',
  returnsGrowth: '+8.2%', // Example for a specific period
};

export const CHART_DATA = {
  weekly: [42, 58, 51, 73, 88, 65, 79, 94], // Number of returns
  labels: ['Apr W1', 'Apr W2', 'Apr W3', 'Apr W4', 'May W1', 'May W2', 'May W3', 'May W4'],
  revenue: [18200, 22400, 19800, 31200, 28500, 33100, 29800, 35600], // Value of processed returns
};

export const RECENT_ACTIVITY: RecentActivityItem[] = [
  { id: 'act_001', action: 'Created new return request', user: 'Marcus Webb', avatar: 'MW', time: '2 minutes ago', type: 'create', relatedId: 'ret_005' },
  { id: 'act_002', action: 'Approved return request', user: 'Sarah Chen', avatar: 'SC', time: '1 hour ago', type: 'approve', relatedId: 'ret_002' },
  { id: 'act_003', action: 'Escalated return request', user: 'Marcus Webb', avatar: 'MW', time: '4 hours ago', type: 'escalate', relatedId: 'ret_004' },
  { id: 'act_004', action: 'Processed refund for', user: 'Olivia Taylor', avatar: 'OT', time: 'yesterday', type: 'process', relatedId: 'ret_003' },
  { id: 'act_005', action: 'Rejected return request', user: 'Sarah Chen', avatar: 'SC', time: '2 days ago', type: 'reject', relatedId: 'ret_006' },
  { id: 'act_006', action: 'Created new report summary', user: 'Marcus Webb', avatar: 'MW', time: '3 days ago', type: 'create', relatedId: 'rep_004' },
];

export const OVERALL_REASON_OPTIONS: { value: OverallReason; label: string }[] = [
  { value: 'damaged', label: 'Damaged' },
  { value: 'wrong_item', label: 'Wrong Item' },
  { value: 'changed_mind', label: 'Changed Mind' },
  { value: 'defective', label: 'Defective' },
  { value: 'too_large', label: 'Too Large / Wrong Size' },
  { value: 'other', label: 'Other' },
];

export const REQUESTED_ACTION_OPTIONS: { value: RequestedAction; label: string }[] = [
  { value: 'refund', label: 'Refund' },
  { value: 'exchange', label: 'Exchange' },
  { value: 'store_credit', label: 'Store Credit' },
];

export const RETURN_STATUS_OPTIONS: { value: ReturnRequestStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'processed', label: 'Processed' },
  { value: 'escalated', label: 'Escalated' },
];

export const RETURN_PRIORITY_OPTIONS: { value: ReturnPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export function getById<T extends { id: string }>(arr: T[], id: string): T | undefined {
  return arr.find(x => x.id === id);
}