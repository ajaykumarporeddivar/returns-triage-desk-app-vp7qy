import { type NextRequest } from 'next/server'
import {
  MOCK_INTAKE,
  MOCK_TRIAGE_DASHBOARD,
  MOCK_REPORTING,
  type IntakeRecord,
  type TriageDashboardRecord,
  type ReportingRecord,
} from '@/lib/data'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type') || 'intake' // Default search type

  let sourceData: (IntakeRecord | TriageDashboardRecord | ReportingRecord)[] = []

  switch (type) {
    case 'intake':
      sourceData = MOCK_INTAKE
      break
    case 'triage-dashboard':
      sourceData = MOCK_TRIAGE_DASHBOARD
      break
    case 'reporting':
      sourceData = MOCK_REPORTING
      break
    default:
      sourceData = MOCK_INTAKE // Default to intake
      break
  }

  const lowerCaseQuery = query.toLowerCase()
  let results: (IntakeRecord | TriageDashboardRecord | ReportingRecord)[] = []

  if (lowerCaseQuery === '') {
    results = sourceData.slice(0, 5) // Return first 5 if query is empty
  } else {
    results = sourceData.filter(item => {
      const idMatch = item.id.toLowerCase().includes(lowerCaseQuery)
      const titleMatch = item.title.toLowerCase().includes(lowerCaseQuery)
      return idMatch || titleMatch
    })
  }

  // Limit to max 20 results
  const limitedResults = results.slice(0, 20)

  return new Response(
    JSON.stringify({
      ok: true,
      data: {
        results: limitedResults,
        total: limitedResults.length,
        query: query,
        type: type,
      },
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    },
  )
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: CORS_HEADERS,
  })
}