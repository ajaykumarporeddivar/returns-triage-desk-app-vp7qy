export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export type OverallReason = 'damaged' | 'wrong_item' | 'changed_mind' | 'defective' | 'too_large' | 'other';
export type RequestedAction = 'refund' | 'exchange' | 'store_credit';
export type ReturnRequestStatus = 'pending' | 'approved' | 'rejected' | 'processed' | 'escalated';
export type ReturnPriority = 'low' | 'medium' | 'high';

export interface ProductItem {
  name: string;
  quantity: number;
  itemReason?: string; // Specific reason for this item's return
  pricePerUnit: number;
}

export interface ReturnRequest {
  id: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  orderId: string;
  customerName: string;
  customerEmail: string;
  overallReason: OverallReason;
  requestedAction: RequestedAction;
  products: ProductItem[];
  status: ReturnRequestStatus;
  value: number; // Total value of items being returned
  priority: ReturnPriority;
  resolutionDate?: string; // Date when the request was approved/rejected/processed
  returnReasonDetails?: string; // Detailed customer description of the issue
  images?: string[]; // URLs of images provided by the customer
  notes?: string; // Internal notes from the operations manager
  assignedTo?: string; // ID of the DemoUser assigned to this request
  tags?: string[]; // e.g., ['high-value', 'fragile', 'urgent']
}

export interface ReportSummary {
  totalRequests: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  processedRequests: number;
  escalatedRequests: number;
  totalValuePending: number;
  totalValueProcessed: number;
  averageReturnValue: number;
  topReasons: { reason: OverallReason; count: number }[];
  statusBreakdown: { status: ReturnRequestStatus; count: number }[];
}

export type ActivityType = 'created' | 'status_update' | 'note_added' | 'assigned' | 'exported';

export interface RecentActivityItem {
  id: string;
  timestamp: string; // ISO date string
  userId: string;
  userName: string;
  activityType: ActivityType;
  description: string;
  returnRequestId?: string;
  returnRequestOrderId?: string;
}