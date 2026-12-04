'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, Clock, Lock, RefreshCw, ShieldAlert } from 'lucide-react'
import { AdminShell } from '@/components/admin-shell'
import { formatEventDisplayName } from '@/lib/event-names'

interface MetaMonitorSummary {
  total_count: number
  http_accepted: number
  sdk_dispatched?: number
  telemetry_only: number
  retrying: number
  failed: number
  blocked: number
  total_retries: number
  last_activity_at: string | null
}

interface MetaMonitorEvent {
  event_id: string
  event_name: string
  source: 'CAPI' | 'SDK' | 'FIRST_PARTY'
  original_event_at: string
  dispatched_at: string
  api_response_at: string | null
  status: 'http_accepted' | 'dispatched' | 'telemetry_only' | 'retrying' | 'failed' | 'blocked'
  http_status: number | null
  retry_count: number
  amount: number | null
  currency: string | null
  sanitized_error: string | null
}

function formatIst(iso: string | null): string {
  if (!iso) return '—'
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(iso)) + ' IST'
  } catch {
    return iso
  }
}

const DEMO_EVENTS: MetaMonitorEvent[] = [
  {
    event_id: 'trial_sub_demo_1',
    event_name: 'StartTrial',
    source: 'CAPI',
    original_event_at: '2026-12-04T06:39:50Z',
    dispatched_at: '2026-12-04T06:40:00Z',
    api_response_at: '2026-12-04T06:40:01Z',
    status: 'http_accepted',
    http_status: 200,
    retry_count: 0,
    amount: 1.0,
    currency: 'INR',
    sanitized_error: null,
  },
  {
    event_id: 'sub_sub_demo_1',
    event_name: 'Subscribe',
    source: 'CAPI',
    original_event_at: '2026-12-04T06:44:50Z',
    dispatched_at: '2026-12-04T06:45:00Z',
    api_response_at: null,
    status: 'blocked',
    http_status: null,
    retry_count: 0,
    amount: 990.0,
    currency: 'INR',
    sanitized_error: 'META_CAPI_SUBSCRIBE_ENABLED_disabled',
  },
  {
    event_id: 'purchase_pay_demo_1',
    event_name: 'Purchase',
    source: 'CAPI',
    original_event_at: '2026-12-04T06:49:50Z',
    dispatched_at: '2026-12-04T06:50:00Z',
    api_response_at: '2026-12-04T06:50:01Z',
    status: 'retrying',
    http_status: 401,
    retry_count: 2,
    amount: 990.0,
    currency: 'INR',
    sanitized_error: 'HTTP_401',
  },
  {
    event_id: 'fp_view_content_demo',
    event_name: 'ViewContent',
    source: 'FIRST_PARTY',
    original_event_at: '2026-12-04T06:52:00Z',
    dispatched_at: '2026-12-04T06:52:00Z',
    api_response_at: null,
    status: 'telemetry_only',
    http_status: null,
    retry_count: 0,
    amount: null,
    currency: null,
    sanitized_error: 'first_party_analytics_only (not_sdk_dispatch)',
  },
]

const PAGE_SIZE = 25

export default function MetaEventMonitorPage() {
  const [staffToken, setStaffToken] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [isDemo, setIsDemo] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [summary, setSummary] = useState<MetaMonitorSummary | null>(null)
  const [events, setEvents] = useState<MetaMonitorEvent[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [page, setPage] = useState(0)

  const [sourceFilter, setSourceFilter] = useState('')
  const [eventFilter, setEventFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  function applyDemoFilters() {
    const filtered = DEMO_EVENTS.filter((e) => {
      if (sourceFilter && e.source !== sourceFilter) return false
      if (eventFilter && e.event_name !== eventFilter) return false
      if (statusFilter && e.status !== statusFilter) return false
      return true
    })
    setEvents(filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE))
    setTotalCount(filtered.length)
    setSummary({
      total_count: filtered.length,
      http_accepted: filtered.filter((e) => e.status === 'http_accepted').length,
      sdk_dispatched: filtered.filter((e) => e.source === 'SDK' && e.status === 'dispatched').length,
      telemetry_only: filtered.filter((e) => e.status === 'telemetry_only').length,
      retrying: filtered.filter((e) => e.status === 'retrying').length,
      failed: filtered.filter((e) => e.status === 'failed').length,
      blocked: filtered.filter((e) => e.status === 'blocked').length,
      total_retries: filtered.reduce((acc, e) => acc + e.retry_count, 0),
      last_activity_at: filtered[0]?.dispatched_at ?? null,
    })
  }

  async function loadMonitor(token: string, nextPage = page) {
    if (isDemo) {
      applyDemoFilters()
      return
    }
    setLoading(true)
    setError(null)
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!supabaseUrl) {
        setError('Supabase URL not configured. Staff JWT required for live queries.')
        return
      }
      const res = await fetch(`${supabaseUrl}/rest/v1/rpc/meta_event_monitor_feed`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
        },
        body: JSON.stringify({
          p_limit: PAGE_SIZE,
          p_offset: nextPage * PAGE_SIZE,
          p_source: sourceFilter || null,
          p_event_name: eventFilter || null,
          p_status: statusFilter || null,
          p_from: fromDate || null,
          p_to: toDate || null,
        }),
      })
      if (res.status === 401 || res.status === 403) {
        setAuthorized(false)
        setError('Access denied: Staff role required (private.is_staff()).')
        return
      }
      const data = await res.json()
      setSummary(data.summary)
      setTotalCount(data.total_count ?? 0)
      setEvents(data.events || [])
      setAuthorized(true)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load Meta Event Monitor')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('demo') === '1') {
      setIsDemo(true)
      setAuthorized(true)
    }
  }, [])

  useEffect(() => {
    if (isDemo) applyDemoFilters()
  }, [isDemo, sourceFilter, eventFilter, statusFilter, page])

  useEffect(() => {
    if (!authorized || isDemo || !staffToken) return
    const timer = setInterval(() => loadMonitor(staffToken, page), 10000)
    return () => clearInterval(timer)
  }, [authorized, isDemo, staffToken, page, sourceFilter, eventFilter, statusFilter, fromDate, toDate])

  return (
    <AdminShell
      title="Meta Event Monitor"
      subtitle="Dataset 1689396116142676 — Combined CAPI & SDK dispatch telemetry (UTC stored, IST displayed)."
    >
      <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
        <strong>Verification Rule:</strong> First-party analytics (<code className="font-mono">FIRST_PARTY</code> /{' '}
        <code className="font-mono">telemetry_only</code>) are never classified as Meta SDK dispatches. CAPI{' '}
        <code className="font-mono">http_accepted</code> (<code className="font-mono">http_status = 200</code>) means
        HTTP receipt only — confirmed Meta processing &amp; optimization eligibility require Events Manager Diagnostics.
      </div>

      {!authorized ? (
        <div className="mt-6 max-w-xl rounded-2xl border border-border bg-card/60 p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <Lock className="size-5 text-pink-400" />
            Staff Authentication Required
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Protected by <code className="font-mono">private.is_staff()</code> RBAC. No PII or access tokens are
            exposed.
          </p>
          <div className="mt-4 flex gap-3">
            <input
              type="password"
              value={staffToken}
              onChange={(e) => setStaffToken(e.target.value)}
              placeholder="Staff Bearer Token"
              className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => loadMonitor(staffToken, 0)}
              disabled={!staffToken || loading}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              <RefreshCw className="size-4" />
              {loading ? 'Loading...' : 'Unlock'}
            </button>
          </div>
          {error && (
            <p className="mt-3 flex items-center gap-2 text-xs text-red-400">
              <ShieldAlert className="size-4 shrink-0" />
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-6">
          {summary && (
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded-xl border border-border bg-card/60 p-4">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-emerald-400" /> CAPI HTTP Accepted
                </p>
                <p className="mt-1 font-heading text-2xl font-bold">{summary.http_accepted}</p>
              </div>
              <div className="rounded-xl border border-border bg-card/60 p-4">
                <p className="text-xs text-muted-foreground">SDK Dispatched / 1P Telemetry</p>
                <p className="mt-1 font-heading text-2xl font-bold">
                  {summary.sdk_dispatched ?? 0} / {summary.telemetry_only}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card/60 p-4">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="size-3.5 text-amber-400" /> Retrying / Blocked
                </p>
                <p className="mt-1 font-heading text-2xl font-bold">
                  {summary.retrying} / {summary.blocked}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card/60 p-4">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <AlertTriangle className="size-3.5 text-red-400" /> Failed (Retries)
                </p>
                <p className="mt-1 font-heading text-2xl font-bold">
                  {summary.failed} ({summary.total_retries})
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card/60 p-4">
                <p className="text-xs text-muted-foreground">Last Activity (IST)</p>
                <p className="mt-1 text-xs font-semibold">{formatIst(summary.last_activity_at)}</p>
              </div>
            </section>
          )}

          {/* Filters */}
          <section className="grid gap-3 rounded-2xl border border-border bg-card/60 p-4 sm:grid-cols-2 lg:grid-cols-6">
            <select
              value={sourceFilter}
              onChange={(e) => { setPage(0); setSourceFilter(e.target.value) }}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
            >
              <option value="">All Sources</option>
              <option value="CAPI">CAPI</option>
              <option value="SDK">SDK</option>
              <option value="FIRST_PARTY">FIRST_PARTY</option>
            </select>
            <select
              value={eventFilter}
              onChange={(e) => { setPage(0); setEventFilter(e.target.value) }}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
            >
              <option value="">All Events</option>
              <option value="App Install">App Install</option>
              <option value="ActivateApp">ActivateApp</option>
              <option value="CompleteRegistration">CompleteRegistration</option>
              <option value="CompleteTutorial">CompleteTutorial</option>
              <option value="ViewContent">ViewContent</option>
              <option value="InitiateCheckout">InitiateCheckout</option>
              <option value="StartTrial">StartTrial</option>
              <option value="Subscribe">Subscribe</option>
              <option value="Purchase">Purchase</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => { setPage(0); setStatusFilter(e.target.value) }}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
            >
              <option value="">All Statuses</option>
              <option value="http_accepted">http_accepted</option>
              <option value="dispatched">dispatched</option>
              <option value="telemetry_only">telemetry_only</option>
              <option value="retrying">retrying</option>
              <option value="blocked">blocked</option>
              <option value="failed">failed</option>
            </select>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => { setPage(0); setFromDate(e.target.value) }}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => { setPage(0); setToDate(e.target.value) }}
              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs"
            />
            {!isDemo && (
              <button
                type="button"
                onClick={() => loadMonitor(staffToken, page)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-white/5"
              >
                <RefreshCw className="size-3.5" /> Apply / Refresh
              </button>
            )}
          </section>

          <section className="overflow-x-auto rounded-2xl border border-border bg-card/60 p-4">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground">
                <tr>
                  <th className="py-2 pr-3">Event</th>
                  <th className="py-2 pr-3">Source</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">HTTP / Retries</th>
                  <th className="py-2 pr-3">Original Event (IST)</th>
                  <th className="py-2 pr-3">Dispatched (IST)</th>
                  <th className="py-2 pr-3">API Response (IST)</th>
                  <th className="py-2">Sanitized Error / Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {events.map((ev) => (
                  <tr key={`${ev.source}_${ev.event_id}`}>
                    <td className="py-2 pr-3 font-medium">
                      {formatEventDisplayName(ev.event_name)}
                    </td>
                    <td className="py-2 pr-3">{ev.source}</td>
                    <td className="py-2 pr-3">{ev.status}</td>
                    <td className="py-2 pr-3">
                      {ev.http_status ?? '—'} / {ev.retry_count}
                    </td>
                    <td className="py-2 pr-3 text-muted-foreground">{formatIst(ev.original_event_at)}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{formatIst(ev.dispatched_at)}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{formatIst(ev.api_response_at)}</td>
                    <td className="py-2 font-mono text-[11px] text-red-300">
                      {ev.sanitized_error ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Showing {events.length} of {totalCount} events (Page {page + 1})
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page === 0}
                  onClick={() => {
                    const next = Math.max(0, page - 1)
                    setPage(next)
                    if (!isDemo) loadMonitor(staffToken, next)
                  }}
                  className="rounded-lg border border-border px-2.5 py-1 disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={(page + 1) * PAGE_SIZE >= totalCount}
                  onClick={() => {
                    const next = page + 1
                    setPage(next)
                    if (!isDemo) loadMonitor(staffToken, next)
                  }}
                  className="rounded-lg border border-border px-2.5 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </AdminShell>
  )
}
