'use client'

import { useEffect, useState } from 'react'
import { AdminShell } from '@/components/admin-shell'
import { formatEventDisplayName } from '@/lib/event-names'
import { Activity, AlertTriangle, Clock, Eye, Lock, Radio, RefreshCw, ShieldAlert, Users } from 'lucide-react'

type RealtimeSnapshot = {
  online_users: number
  active_sessions: number
  active_windows: { m1: number; m5: number; m15: number; m30: number; m60: number }
  screen_distribution: { screen: string; count: number }[]
  live_feed: {
    event_id: string
    event_name: string
    pseudonym: string
    attribution_type: string
    utm_source: string | null
    campaign_id: string | null
    ad_id: string | null
    amount_paise: number | null
    created_at: string
  }[]
  errors_60m: { category: string; code: string; count: number }[]
  live_ad_conversions: {
    campaign_id: string
    adset_id: string
    ad_id: string
    events_60m: number
    trials_60m: number
    paid_60m: number
  }[]
}

type EngagementSummary = {
  dau: number
  wau: number
  mau: number
  new_users: number
  returning_users: number
  avg_session_seconds: number
  median_session_seconds: number
  d1_retention_pct: number
  d7_retention_pct: number
  d30_retention_pct: number
  subscription_churn: {
    trials: number
    subscriptions: number
    renewals: number
    cancelled: number
    expired: number
    refunds: number
  }
}

type JourneyRow = {
  event_id: string
  event_name: string
  attribution_type: string
  campaign_id: string | null
  ad_id: string | null
  amount_paise: number | null
  created_at: string
}

const DEMO_SNAPSHOT: RealtimeSnapshot = {
  online_users: 48,
  active_sessions: 52,
  active_windows: { m1: 19, m5: 52, m15: 94, m30: 141, m60: 218 },
  screen_distribution: [
    { screen: 'nearby', count: 24 },
    { screen: 'chat', count: 12 },
    { screen: 'inbox', count: 7 },
    { screen: 'private_album', count: 5 },
    { screen: 'paywall', count: 4 },
  ],
  live_feed: [
    { event_id: 'ev_1', event_name: 'payment_success', pseudonym: 'a8f19c204b', attribution_type: 'paid', utm_source: 'meta', campaign_id: '120201', ad_id: '120203', amount_paise: 99000, created_at: '2026-12-04T06:00:00Z' },
    { event_id: 'ev_2', event_name: 'trial_started', pseudonym: 'c42d81e09a', attribution_type: 'paid', utm_source: 'meta', campaign_id: '120201', ad_id: '120204', amount_paise: 100, created_at: '2026-12-04T05:59:30Z' },
    { event_id: 'ev_3', event_name: 'paywall_viewed', pseudonym: 'e91b07a33d', attribution_type: 'organic', utm_source: null, campaign_id: null, ad_id: null, amount_paise: null, created_at: '2026-12-04T05:59:00Z' },
    { event_id: 'ev_4', event_name: 'signup_completed', pseudonym: '7b20f4a11c', attribution_type: 'paid', utm_source: 'meta', campaign_id: '130301', ad_id: '130303', amount_paise: null, created_at: '2026-12-04T05:58:10Z' },
  ],
  errors_60m: [
    { category: 'network', code: 'signed_url_timeout', count: 2 },
    { category: 'media', code: 'corrupt_image_rejected', count: 1 },
  ],
  live_ad_conversions: [
    { campaign_id: '120201', adset_id: '120202', ad_id: '120203', events_60m: 34, trials_60m: 5, paid_60m: 2 },
    { campaign_id: '120201', adset_id: '120202', ad_id: '120204', events_60m: 21, trials_60m: 3, paid_60m: 1 },
  ],
}

const DEMO_ENGAGEMENT: EngagementSummary = {
  dau: 412,
  wau: 1380,
  mau: 3490,
  new_users: 96,
  returning_users: 316,
  avg_session_seconds: 342,
  median_session_seconds: 215,
  d1_retention_pct: 42.5,
  d7_retention_pct: 21.8,
  d30_retention_pct: 11.2,
  subscription_churn: { trials: 62, subscriptions: 18, renewals: 6, cancelled: 3, expired: 2, refunds: 1 },
}

export default function RealtimeAnalyticsPage() {
  const [staffToken, setStaffToken] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [isDemo, setIsDemo] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [snapshot, setSnapshot] = useState<RealtimeSnapshot | null>(null)
  const [engagement, setEngagement] = useState<EngagementSummary | null>(null)
  const [selectedPseudonym, setSelectedPseudonym] = useState<string | null>(null)
  const [journey, setJourney] = useState<JourneyRow[]>([])
  const [transportMode, setTransportMode] = useState<'demo' | 'realtime' | 'polling'>('polling')

  async function loadAll(token: string) {
    setLoading(true)
    setError(null)
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!supabaseUrl) {
        setError('Supabase URL not configured. Staff JWT required for live queries.')
        return
      }
      const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      }
      const [snapRes, engRes] = await Promise.all([
        fetch(`${supabaseUrl}/rest/v1/rpc/realtime_analytics_snapshot`, { method: 'POST', headers, body: '{}' }),
        fetch(`${supabaseUrl}/rest/v1/rpc/product_engagement_summary`, { method: 'POST', headers, body: '{}' }),
      ])
      if (snapRes.status === 401 || snapRes.status === 403) {
        setAuthorized(false)
        setError('Access denied: Staff role required (private.is_staff()).')
        return
      }
      setSnapshot(await snapRes.json())
      setEngagement(await engRes.json())
      setAuthorized(true)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load realtime analytics')
    } finally {
      setLoading(false)
    }
  }

  async function loadJourney(pseudonym: string) {
    setSelectedPseudonym(pseudonym)
    if (isDemo) {
      setJourney([
        { event_id: 'j1', event_name: 'app_first_open', attribution_type: 'paid', campaign_id: '120201', ad_id: '120203', amount_paise: null, created_at: '2026-12-04T05:50:00Z' },
        { event_id: 'j2', event_name: 'signup_completed', attribution_type: 'paid', campaign_id: '120201', ad_id: '120203', amount_paise: null, created_at: '2026-12-04T05:52:00Z' },
        { event_id: 'j3', event_name: 'paywall_viewed', attribution_type: 'paid', campaign_id: '120201', ad_id: '120203', amount_paise: null, created_at: '2026-12-04T05:55:00Z' },
        { event_id: 'j4', event_name: 'payment_success', attribution_type: 'paid', campaign_id: '120201', ad_id: '120203', amount_paise: 99000, created_at: '2026-12-04T06:00:00Z' },
      ])
      return
    }
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    if (!supabaseUrl) return
    const res = await fetch(`${supabaseUrl}/rest/v1/rpc/pseudonymous_user_journey`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${staffToken}`,
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      },
      body: JSON.stringify({ p_pseudonym: pseudonym }),
    })
    if (res.ok) setJourney(await res.json())
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('demo') === '1') {
      setIsDemo(true)
      setAuthorized(true)
      setTransportMode('demo')
      setSnapshot(DEMO_SNAPSHOT)
      setEngagement(DEMO_ENGAGEMENT)
    }
  }, [])

  // Hybrid Supabase Realtime (private staff:analytics channel) + 10s fallback polling
  useEffect(() => {
    if (!authorized || isDemo || !staffToken) return
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
    let ws: WebSocket | null = null
    let hbTimer: ReturnType<typeof setInterval> | null = null
    let lastRefreshAt = 0

    if (supabaseUrl && anonKey) {
      try {
        const wsUrl = `${supabaseUrl.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(anonKey)}&vsn=1.0.0`
        ws = new WebSocket(wsUrl)
        ws.onopen = () => {
          ws?.send(
            JSON.stringify({
              topic: 'realtime:staff:analytics',
              event: 'phx_join',
              payload: {
                config: {
                  broadcast: { self: false },
                  presence: { key: '' },
                  private: true,
                  postgres_changes: [
                    { event: '*', schema: 'public', table: 'app_sessions' },
                    { event: 'INSERT', schema: 'public', table: 'analytics_events' },
                  ],
                },
                access_token: staffToken,
              },
              ref: '1',
            })
          )
          hbTimer = setInterval(() => {
            if (ws?.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: 'hb' }))
            }
          }, 25000)
        }
        ws.onmessage = (msg) => {
          try {
            const parsed = JSON.parse(msg.data)
            if (parsed.event === 'phx_reply' && parsed.payload?.status === 'ok') {
              setTransportMode('realtime')
            } else if (parsed.event === 'postgres_changes' || parsed.event === 'broadcast') {
              const now = Date.now()
              if (now - lastRefreshAt >= 2000) {
                lastRefreshAt = now
                loadAll(staffToken)
              }
            }
          } catch {
            // Ignore malformed realtime frames
          }
        }
        ws.onerror = () => setTransportMode('polling')
        ws.onclose = () => setTransportMode('polling')
      } catch {
        setTransportMode('polling')
      }
    }

    const timer = setInterval(() => {
      loadAll(staffToken)
    }, 10000)
    return () => {
      clearInterval(timer)
      if (hbTimer) clearInterval(hbTimer)
      if (ws && ws.readyState === WebSocket.OPEN) ws.close()
    }
  }, [authorized, isDemo, staffToken])

  return (
    <AdminShell
      title="Realtime User Activity & Product Analytics"
      subtitle="Live sessions, active time windows, screen distribution, DAU/WAU/MAU, D1/D7/D30 retention, churn, and audited pseudonymous journeys."
    >
      {!authorized ? (
        <div className="mt-8 max-w-xl rounded-2xl border border-border bg-card/60 p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <Lock className="size-5 text-pink-400" />
            Staff Authentication Required
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Protected by `private.is_staff()` RBAC. Individual pseudonymous journeys are access-audited in `analytics_audit_log`.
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
              onClick={() => loadAll(staffToken)}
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
      ) : snapshot && engagement && (
        <div className="mt-6 flex flex-col gap-6">
          {isDemo && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
              <strong>Synthetic Live Preview:</strong> Multi-session simulated data (no live production PII or unapproved Meta tracking).
            </div>
          )}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Transport:{' '}
              <strong className="text-foreground">
                {transportMode === 'realtime'
                  ? 'Supabase Realtime (staff:analytics) + 10s fallback polling'
                  : transportMode === 'demo'
                  ? 'Demo Snapshot (no network)'
                  : '10s Polling (Realtime WebSocket fallback)'}
              </strong>
            </span>
          </div>

          {/* Modules 1 & 2: Realtime Online, Active Sessions, & 1/5/15/30/60m Windows */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Radio className="size-3.5 text-emerald-400" /> Realtime Online / Sessions</p>
              <p className="mt-1 font-heading text-2xl font-bold">{snapshot.online_users} / {snapshot.active_sessions}</p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock className="size-3.5 text-pink-400" /> Active (1m / 5m / 15m / 30m / 60m)</p>
              <p className="mt-1 font-heading text-base font-bold">
                {snapshot.active_windows.m1} / {snapshot.active_windows.m5} / {snapshot.active_windows.m15} / {snapshot.active_windows.m30} / {snapshot.active_windows.m60}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Users className="size-3.5 text-orange-400" /> DAU / WAU / MAU (New vs Ret)</p>
              <p className="mt-1 font-heading text-base font-bold">
                {engagement.dau} / {engagement.wau} / {engagement.mau} ({engagement.new_users}N / {engagement.returning_users}R)
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Activity className="size-3.5 text-sky-400" /> Retention (D1 / D7 / D30) &amp; Session</p>
              <p className="mt-1 font-heading text-base font-bold">
                {engagement.d1_retention_pct}% / {engagement.d7_retention_pct}% / {engagement.d30_retention_pct}% • {engagement.median_session_seconds}s med
              </p>
            </div>
          </section>

          {/* Modules 3, 10, 11, 12 */}
          <section className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Current Screen Distribution</h2>
              <ul className="mt-3 flex flex-col gap-2 text-xs">
                {snapshot.screen_distribution.map((s) => (
                  <li key={s.screen} className="flex justify-between">
                    <span className="font-mono">{s.screen}</span>
                    <span className="font-semibold">{s.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Subscription &amp; Churn (Verified Cashfree)</h2>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>Trials: <strong>{engagement.subscription_churn.trials}</strong></div>
                <div>Paid: <strong>{engagement.subscription_churn.subscriptions}</strong></div>
                <div>Renewals: <strong>{engagement.subscription_churn.renewals}</strong></div>
                <div>Cancelled: <strong>{engagement.subscription_churn.cancelled}</strong></div>
                <div>Expired: <strong>{engagement.subscription_churn.expired}</strong></div>
                <div>Refunds: <strong>{engagement.subscription_churn.refunds}</strong></div>
              </div>
              <h3 className="mt-4 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <AlertTriangle className="size-3.5 text-amber-400" /> System Health &amp; Errors (60m)
              </h3>
              <ul className="mt-2 flex flex-col gap-1 text-xs">
                {snapshot.errors_60m.map((er) => (
                  <li key={`${er.category}_${er.code}`} className="flex justify-between">
                    <span>{er.category}: {er.code}</span>
                    <strong>{er.count}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Ad Conversions (60m)</h2>
              <ul className="mt-3 flex flex-col gap-2 text-xs">
                {snapshot.live_ad_conversions.map((a) => (
                  <li key={`${a.campaign_id}_${a.ad_id}`} className="flex justify-between">
                    <span className="font-mono">C:{a.campaign_id} / Ad:{a.ad_id || 'org'}</span>
                    <span>{a.events_60m} ev • {a.trials_60m} tr • {a.paid_60m} ₹990</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Modules 4 & 5: Live Activity Feed + Audited Pseudonymous Journey */}
          <section className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Product Activity Feed (Click Pseudonym for Audited Journey)</h2>
              <div className="mt-3 flex flex-col gap-2 text-xs">
                {snapshot.live_feed.map((ev) => (
                  <div key={ev.event_id} className="flex items-center justify-between border-b border-border/50 pb-1.5">
                    <div>
                      <span className="font-semibold text-foreground">{formatEventDisplayName(ev.event_name)}</span>
                      <span className="ml-2 text-muted-foreground">{ev.campaign_id ? `C:${ev.campaign_id}` : 'organic'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => loadJourney(ev.pseudonym)}
                      className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-pink-300 hover:bg-white/10"
                    >
                      <Eye className="size-3" /> {ev.pseudonym}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card/60 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Restricted Pseudonymous Journey {selectedPseudonym ? `(${selectedPseudonym})` : ''}
              </h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Staff-only (`private.is_staff()`), access-audited in `analytics_audit_log`. Zero PII, photos, messages, or location.
              </p>
              <ul className="mt-3 flex flex-col gap-1.5 text-xs">
                {journey.map((j) => (
                  <li key={j.event_id} className="flex justify-between border-b border-border/40 pb-1">
                    <span className="font-medium">{formatEventDisplayName(j.event_name)}</span>
                    <span className="text-muted-foreground">{j.amount_paise ? `₹${j.amount_paise / 100}` : j.attribution_type}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </AdminShell>
  )
}
