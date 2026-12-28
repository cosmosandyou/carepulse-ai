"use client";

import { UserButton } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import type { DashboardData } from "../../lib/dashboard-data";

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/dashboard", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Dashboard data is unavailable");
        return response.json() as Promise<DashboardData>;
      })
      .then(setData)
      .catch(() => setError(true));
  }, []);

  if (!data && !error) return <main className="dashboard"><p>Loading synthetic operations data...</p></main>;
  if (error || !data) return <main className="dashboard"><p>Dashboard data is unavailable. Please refresh and try again.</p></main>;

  const points = data.weeklyDemand.map((value, index) => `${index * 60},${150 - value}`).join(" ");
  return <main className="dashboard"><header><div><span className="brand">CarePulse AI</span><p>Operations command centre - Synthetic data</p></div><UserButton /></header>
    <section className="dashboard-title"><div><p className="eyebrow">EXECUTIVE OVERVIEW</p><h1>Clinic operations, at a glance.</h1><span>{data.periodLabel}</span></div><button>Download weekly brief</button></section>
    <section className="kpis"><Metric title="Appointments" value={data.kpis.appointments.toLocaleString()} change={data.kpis.appointmentsChange}/><Metric title="No-show rate" value={`${data.kpis.noShowRate}%`} change="Target: under 12%" warn/><Metric title="Average wait" value={`${data.kpis.waitDays} days`} change={data.kpis.waitChange}/><Metric title="High-risk bookings" value={data.kpis.highRiskBookings.toLocaleString()} change={`Reminder coverage: ${data.kpis.reminderCoverage}%`}/></section>
    <section className="grid"><article className="panel demand"><div className="panel-heading"><div><h2>Demand trend</h2><p>Booked appointments by week</p></div><b>+14%</b></div><svg viewBox="0 0 700 170" role="img" aria-label="Twelve week appointment demand trend"><line x1="0" y1="145" x2="700" y2="145" className="gridline"/><polyline points={points} className="trend"/></svg><div className="axis"><span>Apr</span><span>May</span><span>Jun</span></div></article>
      <article className="panel insight"><p className="eyebrow">AI OPERATIONS BRIEFING</p><h2>{data.briefing.headline}</h2><p>{data.briefing.detail}</p><button className="link-button">Review recommended actions -&gt;</button></article></section>
    <section className="grid"><article className="panel table-panel"><div className="panel-heading"><div><h2>Next-week appointment pressure</h2><p>Forecasted appointments across five working days</p></div></div><div className="table"><div className="row table-head"><span>Clinic</span><span>Forecast</span><span>Avg. wait</span><span>Pressure</span></div>{data.clinics.map((clinic) => <div className="row" key={clinic.name}><b>{clinic.name}</b><span>{clinic.forecast}</span><span>{clinic.wait} days</span><span className={`badge ${clinic.risk.toLowerCase()}`}>{clinic.risk}</span></div>)}</div></article>
      <article className="panel risk"><h2>No-show risk drivers</h2><p>Explainable features used in synthetic model scoring</p>{data.riskDrivers.map((driver) => <div className="driver" key={driver.label}><span>{driver.label}</span><div><i style={{ width: `${driver.score}%` }} /></div><b>{driver.score}%</b></div>)}</article></section>
    <footer>CarePulse AI uses {data.source} data only - Human review required for any operational decision.</footer></main>;
}

function Metric({ title, value, change, warn = false }: { title: string; value: string; change: string; warn?: boolean }) {
  return <article className="metric"><p>{title}</p><h2>{value}</h2><span className={warn ? "warn" : "positive"}>{change}</span></article>;
}
