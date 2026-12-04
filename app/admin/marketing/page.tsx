'use client'

import { useEffect, useMemo, useState } from 'react'
import { AdminShell } from '@/components/admin-shell'
import { Filter, Lock, RefreshCw, ShieldAlert } from 'lucide-react'

type FunnelRow = {
  stat_date: string
  attribution_type: 'paid' | 'organic' | 'direct' | 'unknown'
  utm_source: string
  campaign_id: string
  campaign_name?: string
  adset_id: string
  adset_name?: string
  ad_id: string
  ad_name?: string
  user_segment: 'new' | 'returning'
  ad_spend_paise: number
  impressions: number
  clicks: number
  meta_attributed_conversions: number
  installs: number
  first_opens: number
  signups: number
  paywall_views: number
  checkout_starts: number
  trials: number
  subscribers: number
  renewals: number
  failed_payments: number
  refunds: number
  gross_revenue_paise: number
  refunded_paise: number
}

const formatInr = (paise: number) =>
  `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const pct = (num: number, den: number) =>
  den > 0 ? `${((num / den) * 100).toFixed(1)}%` : '—'

export default function MarketingDashboardPage() {
  const [staffToken, setStaffToken] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [isSyntheticDemo, setIsSyntheticDemo] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rows, setRows] = useState<FunnelRow[]>([])
  const [syncHealth, setSyncHealth] = useState<{
    last_status?: string
    last_success_at?: string | null
    is_partial?: boolean
    sanitized_error?: string | null
    token_warning_level?: string
  } | null>(null)

  // Filters (default last 7 days)
  const [dateFrom, setDateFrom] = useState(() => {
    const d = new Date(Date.now() - 7 * 86400000)
    return d.toISOString().slice(0, 10)
  })
  const [dateTo, setDateTo] = useState(() => new Date().toISOString().slice(0, 10))
  const [sourceFilter, setSourceFilter] = useState('all')
  const [campaignFilter, setCampaignFilter] = useState('')
  const [adsetFilter, setAdsetFilter] = useState('')
  const [adFilter, setAdFilter] = useState('')
  const [acqType, setAcqType] = useState<'all' | 'paid' | 'organic'>('all')
  const [userSegment, setUserSegment] = useState<'all' | 'new' | 'returning'>('all')

  async function loadDashboard(token: string) {
    setLoading(true)
    setError(null)
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      if (!supabaseUrl) {
        setAuthorized(false)
        setError('Supabase URL not configured. Staff authentication required to query live analytics.')
        return
      }
      const [res, healthRes] = await Promise.all([
        fetch(`${supabaseUrl}/rest/v1/rpc/analytics_funnel_summary`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
          },
          body: JSON.stringify({
            p_from: dateFrom,
            p_to: dateTo,
          }),
        }),
        fetch(`${supabaseUrl}/rest/v1/rpc/meta_ads_sync_health`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
          },
          body: '{}',
        }),
      ])
      if (res.status === 401 || res.status === 403) {
        setAuthorized(false)
        setError('Access denied: Staff role required (private.is_staff()).')
        return
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }
      const data = await res.json()
      setRows(Array.isArray(data) ? data : [])
      if (healthRes.ok) {
        setSyncHealth(await healthRes.json())
      }
      setAuthorized(true)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load marketing analytics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('demo') === '1') {
      setIsSyntheticDemo(true)
      setAuthorized(true)
      setRows([
        {
          stat_date: '2026-12-03',
          attribution_type: 'paid',
          utm_source: 'meta',
          campaign_id: '120201',
          adset_id: '120202',
          ad_id: '120203',
          user_segment: 'new',
          ad_spend_paise: 1250000,
          impressions: 84000,
          clicks: 2100,
          meta_attributed_conversions: 14,
          installs: 420,
          first_opens: 410,
          signups: 295,
          paywall_views: 240,
          checkout_starts: 85,
          trials: 62,
          subscribers: 18,
          renewals: 4,
          failed_payments: 6,
          refunds: 1,
          gross_revenue_paise: 2184200,
          refunded_paise: 99000,
        },
        {
          stat_date: '2026-12-03',
          attribution_type: 'organic',
          utm_source: 'organic',
          campaign_id: '',
          adset_id: '',
          ad_id: '',
          user_segment: 'returning',
          ad_spend_paise: 0,
          impressions: 0,
          clicks: 0,
          meta_attributed_conversions: 0,
          installs: 0,
          first_opens: 130,
          signups: 88,
          paywall_views: 72,
          checkout_starts: 24,
          trials: 16,
          subscribers: 5,
          renewals: 2,
          failed_payments: 1,
          refunds: 0,
          gross_revenue_paise: 694600,
          refunded_paise: 0,
        },
      ])
    }
  }, [])

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (r.stat_date < dateFrom || r.stat_date > dateTo) return false
      if (sourceFilter !== 'all' && r.utm_source !== sourceFilter) return false
      if (campaignFilter && !r.campaign_id.includes(campaignFilter)) return false
      if (adsetFilter && !r.adset_id.includes(adsetFilter)) return false
      if (adFilter && !r.ad_id.includes(adFilter)) return false
      if (acqType !== 'all' && r.attribution_type !== acqType) return false
      if (userSegment !== 'all' && r.user_segment !== userSegment) return false
      return true
    })
  }, [rows, dateFrom, dateTo, sourceFilter, campaignFilter, adsetFilter, adFilter, acqType, userSegment])

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, r) => ({
        spend: acc.spend + r.ad_spend_paise,
        impressions: acc.impressions + r.impressions,
        clicks: acc.clicks + r.clicks,
        metaConv: acc.metaConv + r.meta_attributed_conversions,
        installs: acc.installs + r.installs,
        firstOpens: acc.firstOpens + r.first_opens,
        signups: acc.signups + r.signups,
        paywallViews: acc.paywallViews + r.paywall_views,
        checkoutStarts: acc.checkoutStarts + r.checkout_starts,
        trials: acc.trials + r.trials,
        subscribers: acc.subscribers + r.subscribers,
        renewals: acc.renewals + r.renewals,
        failed: acc.failed + r.failed_payments,
        refunds: acc.refunds + r.refunds,
        gross: acc.gross + r.gross_revenue_paise,
        refunded: acc.refunded + r.refunded_paise,
      }),
      {
        spend: 0,
        impressions: 0,
        clicks: 0,
        metaConv: 0,
        installs: 0,
        firstOpens: 0,
        signups: 0,
        paywallViews: 0,
        checkoutStarts: 0,
        trials: 0,
        subscribers: 0,
        renewals: 0,
        failed: 0,
        refunds: 0,
        gross: 0,
        refunded: 0,
      },
    )
  }, [filtered])

  const netRevenue = totals.gross - totals.refunded
  const ctrPct = totals.impressions > 0 ? ((totals.clicks / totals.impressions) * 100).toFixed(2) + '%' : '—'
  const cpcPaise = totals.clicks > 0 ? totals.spend / totals.clicks : 0
  const cpmPaise = totals.impressions > 0 ? (totals.spend / totals.impressions) * 1000 : 0
  const cpi = totals.installs > 0 ? totals.spend / totals.installs : 0
  const cps = totals.signups > 0 ? totals.spend / totals.signups : 0
  const cpt = totals.trials > 0 ? totals.spend / totals.trials : 0
  const cpa = totals.subscribers > 0 ? totals.spend / totals.subscribers : 0
  const roas = totals.spend > 0 ? (netRevenue / totals.spend).toFixed(2) : '—'

  return (
    <AdminShell
      title="Marketing Attribution & Conversion Funnel"
      subtitle="First-party conversion funnel (Supabase + Cashfree verified) compared alongside authorized Meta Ads reporting metrics."
    >

      {!authorized ? (
        <div className="mt-8 rounded-2xl border border-border bg-card/60 p-6 max-w-xl">
          <h2 className="flex items-center gap-2 font-semibold text-foreground">
            <Lock className="size-5 text-pink-400" />
            Staff Authentication Required
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter an authorized staff Supabase JWT (`private.is_staff()` verified) to inspect campaign spend, funnel drop-off, and net Cashfree revenue.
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
              onClick={() => loadDashboard(staffToken)}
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
        <>
          {isSyntheticDemo && (
            <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
              <strong>Synthetic Test Data Preview:</strong> Meta Ads Reporting API integration is pending. Ad spend, impressions, and clicks shown here are synthetic test fixtures, not live Meta data.
            </div>
          )}
          {syncHealth && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card/60 px-4 py-2 text-xs text-muted-foreground">
              <span>
                Meta Ads Sync: <strong className="text-foreground">{syncHealth.last_status || 'never'}</strong>
                {syncHealth.last_success_at ? ` • Last success: ${syncHealth.last_success_at}` : ''}
                {syncHealth.is_partial ? ' • PARTIAL SYNC (pagination limit reached)' : ''}
                {syncHealth.sanitized_error ? ` • Error: ${syncHealth.sanitized_error}` : ''}
              </span>
              {syncHealth.token_warning_level && ['14d', '7d', '1d', 'expired'].includes(syncHealth.token_warning_level) && (
                <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-semibold text-amber-200">
                  Token Expiry Warning: {syncHealth.token_warning_level}
                </span>
              )}
            </div>
          )}
          <section className="mt-6 grid gap-3 rounded-2xl border border-border bg-card/50 p-4 sm:grid-cols-4 lg:grid-cols-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground sm:col-span-4 lg:col-span-7">
              <Filter className="size-4" /> Filters
            </div>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs">
              <option value="all">All Sources</option>
              <option value="meta">meta</option>
              <option value="google">google</option>
              <option value="organic">organic</option>
            </select>
            <input placeholder="Campaign ID" value={campaignFilter} onChange={(e) => setCampaignFilter(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <input placeholder="Ad Set ID" value={adsetFilter} onChange={(e) => setAdsetFilter(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <input placeholder="Ad ID" value={adFilter} onChange={(e) => setAdFilter(e.target.value)} className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <div className="flex gap-2">
              <select value={acqType} onChange={(e) => setAcqType(e.target.value as 'all' | 'paid' | 'organic')} className="w-1/2 rounded-lg border border-border bg-background px-2 py-1.5 text-xs">
                <option value="all">Paid+Org</option>
                <option value="paid">Paid</option>
                <option value="organic">Organic</option>
              </select>
              <select value={userSegment} onChange={(e) => setUserSegment(e.target.value as 'all' | 'new' | 'returning')} className="w-1/2 rounded-lg border border-border bg-background px-2 py-1.5 text-xs">
                <option value="all">New+Ret</option>
                <option value="new">New</option>
                <option value="returning">Returning</option>
              </select>
            </div>
          </section>

          <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Ad Spend (Meta Ads API)', formatInr(totals.spend)],
              ['Impressions / Clicks / CTR', `${totals.impressions.toLocaleString()} / ${totals.clicks.toLocaleString()} (${ctrPct})`],
              ['CPC / CPM (Meta Ads)', `${formatInr(cpcPaise)} / ${formatInr(cpmPaise)}`],
              ['App Install / App Open (1P)', `${totals.installs.toLocaleString()} / ${totals.firstOpens.toLocaleString()}`],
              ['Sign Up (1P New Users)', totals.signups.toLocaleString()],
              ['Paywall View / Checkout (1P)', `${totals.paywallViews.toLocaleString()} / ${totals.checkoutStarts.toLocaleString()}`],
              ['Trial Started (₹1) / Subscribe (₹990)', `${totals.trials.toLocaleString()} / ${totals.subscribers.toLocaleString()}`],
              ['Renewal / Payment Failed / Refund (1P)', `${totals.renewals} / ${totals.failed} / ${totals.refunds}`],
              ['Gross / Net Revenue (1P ROAS)', `${formatInr(totals.gross)} / ${formatInr(netRevenue)} (${roas}x)`],
              ['CPI / Cost per Sign Up', `${formatInr(cpi)} / ${formatInr(cps)}`],
              ['Cost per Trial Started / Subscribe', `${formatInr(cpt)} / ${formatInr(cpa)}`],
              ['Meta-Reported vs 1P Conversions', `Meta: ${totals.metaConv} | 1P Paid: ${totals.subscribers} (${pct(totals.subscribers, totals.trials)} trial→paid)`],
            ].map(([label, val]) => (
              <div key={label} className="rounded-xl border border-border bg-card/60 p-4">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 font-heading text-lg font-bold text-foreground">{val}</p>
              </div>
            ))}
          </section>

          <section className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card/50">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-white/[0.03] text-muted-foreground">
                <tr>
                  <th className="px-3 py-2.5">Source / Campaign / Ad Set / Ad</th>
                  <th className="px-3 py-2.5">Spend</th>
                  <th className="px-3 py-2.5">Impr / Clicks / CTR</th>
                  <th className="px-3 py-2.5">CPC / CPM</th>
                  <th className="px-3 py-2.5">Meta Conv</th>
                  <th className="px-3 py-2.5">1P Installs</th>
                  <th className="px-3 py-2.5">1P Signups</th>
                  <th className="px-3 py-2.5">1P Trials</th>
                  <th className="px-3 py-2.5">1P Subs / Renew</th>
                  <th className="px-3 py-2.5">1P Net Rev</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((r, idx) => (
                  <tr key={`${r.stat_date}_${r.campaign_id}_${r.ad_id}_${idx}`}>
                    <td className="px-3 py-2.5 font-medium">
                      {r.utm_source || 'organic'}
                      {r.campaign_id ? ` • ${r.campaign_name || r.campaign_id}` : ''}
                      {r.adset_id ? ` • ${r.adset_name || r.adset_id}` : ''}
                      {r.ad_id ? ` • ${r.ad_name || r.ad_id}` : ''}
                    </td>
                    <td className="px-3 py-2.5">{formatInr(r.ad_spend_paise)}</td>
                    <td className="px-3 py-2.5">
                      {r.impressions.toLocaleString()} / {r.clicks.toLocaleString()} ({pct(r.clicks, r.impressions)})
                    </td>
                    <td className="px-3 py-2.5">
                      {r.clicks > 0 ? formatInr(r.ad_spend_paise / r.clicks) : '—'} /{' '}
                      {r.impressions > 0 ? formatInr((r.ad_spend_paise / r.impressions) * 1000) : '—'}
                    </td>
                    <td className="px-3 py-2.5">{r.meta_attributed_conversions}</td>
                    <td className="px-3 py-2.5">{r.installs}</td>
                    <td className="px-3 py-2.5">{r.signups}</td>
                    <td className="px-3 py-2.5">{r.trials}</td>
                    <td className="px-3 py-2.5">{r.subscribers} / {r.renewals}</td>
                    <td className="px-3 py-2.5">{formatInr(r.gross_revenue_paise - r.refunded_paise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </AdminShell>
  )
}
