import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'aether'

let cachedClient = null
async function getDb() {
  if (cachedClient) return cachedClient.db(dbName)
  const client = new MongoClient(uri)
  await client.connect()
  cachedClient = client
  return client.db(dbName)
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/')
  if (path === '' || path === 'health') {
    return NextResponse.json({ ok: true, service: 'aether-api' }, { headers: corsHeaders() })
  }
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() })
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/')
  try {
    const body = await request.json().catch(() => ({}))
    if (path === 'contact') {
      const { name, email, project } = body || {}
      if (!name || !email || !project) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400, headers: corsHeaders() })
      }
      const db = await getDb()
      const doc = {
        id: crypto.randomUUID(),
        name, email, project,
        createdAt: new Date().toISOString(),
      }
      await db.collection('contacts').insertOne(doc)
      return NextResponse.json({ ok: true, id: doc.id }, { headers: corsHeaders() })
    }
    return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() })
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Server error' }, { status: 500, headers: corsHeaders() })
  }
}
