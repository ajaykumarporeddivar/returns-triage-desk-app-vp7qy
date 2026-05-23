import { type NextRequest } from 'next/server'
import {
  MOCK_INTAKE,
  MOCK_TRIAGE_DASHBOARD,
  MOCK_REPORTING,
  STATS,
} from '@/lib/data'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const entity = searchParams.get('entity')

  let dataArray: unknown[] = []
  let entityName = 'intake'

  switch (entity) {
    case 'intake':
      dataArray = MOCK_INTAKE
      entityName = 'intake'
      break
    case 'triage-dashboard':
      dataArray = MOCK_TRIAGE_DASHBOARD
      entityName = 'triage-dashboard'
      break
    case 'reporting':
      dataArray = MOCK_REPORTING
      entityName = 'reporting'
      break
    default:
      dataArray = MOCK_INTAKE // Default to intake if no valid entity specified
      entityName = 'intake'
      break
  }

  return new Response(
    JSON.stringify({
      ok: true,
      data: {
        [entityName]: dataArray,
        stats: STATS,
        total: dataArray.length,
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

export async function POST(request: NextRequest): Promise<Response> {
  let receivedBody: unknown = {}
  try {
    receivedBody = await request.json()
  } catch (error) {
    // If body is not JSON, handle gracefully
    receivedBody = { error: 'Invalid JSON body', details: String(error) }
  }

  return new Response(
    JSON.stringify({
      ok: true,
      message: 'Demo mode — data not persisted',
      received: receivedBody,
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