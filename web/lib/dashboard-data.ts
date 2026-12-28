export type Pressure = "High" | "Watch" | "Stable";

export type DashboardData = {
  periodLabel: string;
  source: "synthetic";
  generatedAt: string;
  kpis: { appointments: number; appointmentsChange: string; noShowRate: number; waitDays: number; waitChange: string; highRiskBookings: number; reminderCoverage: number };
  weeklyDemand: number[];
  clinics: Array<{ name: string; forecast: number; risk: Pressure; wait: number; volume: number }>;
  riskDrivers: Array<{ label: string; score: number }>;
  briefing: { headline: string; detail: string };
};

// API-owned source of truth for the hosted synthetic portfolio demonstration.
export function getDashboardData(): DashboardData {
  return {
    periodLabel: "Last 90 days - Dublin clinic network",
    source: "synthetic",
    generatedAt: new Date().toISOString(),
    kpis: { appointments: 8946, appointmentsChange: "+8.2% vs prior period", noShowRate: 13.4, waitDays: 23.1, waitChange: "-1.6 days vs prior period", highRiskBookings: 1128, reminderCoverage: 74 },
    weeklyDemand: [64, 71, 67, 78, 83, 76, 91, 96, 89, 102, 98, 111],
    clinics: [
      { name: "Tallaght", forecast: 438, risk: "High", wait: 29, volume: 86 },
      { name: "Blanchardstown", forecast: 405, risk: "High", wait: 27, volume: 80 },
      { name: "North Dublin", forecast: 371, risk: "Watch", wait: 24, volume: 74 },
      { name: "Rathmines", forecast: 295, risk: "Stable", wait: 19, volume: 58 },
      { name: "Sandyford", forecast: 264, risk: "Stable", wait: 17, volume: 52 }
    ],
    riskDrivers: [
      { label: "Previous missed visits", score: 92 }, { label: "No reminder sent", score: 78 },
      { label: "Monday appointment", score: 58 }, { label: "Longer travel distance", score: 46 }, { label: "Rain flag", score: 31 }
    ],
    briefing: { headline: "Focus capacity on Tallaght and Blanchardstown.", detail: "Both clinics show the highest combined waiting-time and attendance pressure. Prioritise reminders for follow-up appointments and retain a flexible 4% low-risk overbooking buffer." }
  };
}
