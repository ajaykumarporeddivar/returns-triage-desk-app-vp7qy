'use client'
import { useParams } from 'next/navigation'
import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Modal } from '@/components/ui' // Added Modal
import { AppHeader } from '@/components/layout'
import { formatCurrency } from '@/lib/utils' // Removed formatDate as createdAt is not in SPEC CONTRACT types
import { MOCK_INTAKE, MOCK_TRIAGE_DASHBOARD, MOCK_REPORTING } from '@/lib/data'
import { Search, Plus, Download, Eye, X } from 'lucide-react'
import type { IntakeRecord, TriageDashboardRecord, ReportingRecord, WorkflowStatus } from '@/lib/types'

// Local state for new items in Intake for demo purposes.
// This is not persistent but allows the form to "add" items to the view.
// For Triage and Reporting, we'll primarily filter/search the mock data.
// Initialize local state with mock data for Intake to simulate adding items.
const initialIntakeRecords: IntakeRecord[] = MOCK_INTAKE.map(item => ({ ...item }));

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''
  const [search, setSearch] = useState('')
  const [