import { ShieldAlert, TrendingDown, Timer, IndianRupee } from 'lucide-react';
import { KPICard } from '@/components/shared/KPICard';
import { FraudFeed } from './FraudFeed';
import { RiskCharts } from './RiskCharts';
import { TrustHealthCard } from './TrustHealthCard';
import { kpiSnapshot } from '@/data';
import { formatCompactCurrency } from '@/lib/formatters';

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Fraud Blocked (30d)"
          value={formatCompactCurrency(kpiSnapshot.fraudBlockedAmount)}
          delta={kpiSnapshot.fraudBlockedDelta}
          deltaGood="up"
          icon={ShieldAlert}
          sublabel="vs previous 30 days"
        />
        <KPICard
          label="False Positive Rate"
          value={`${kpiSnapshot.falsePositiveRate}%`}
          delta={kpiSnapshot.falsePositiveDelta}
          deltaGood="down"
          icon={TrendingDown}
          sublabel="Legitimate orders incorrectly flagged"
        />
        <KPICard
          label="Avg. Resolution Time"
          value={`${kpiSnapshot.avgResolutionMins} min`}
          delta={kpiSnapshot.avgResolutionDelta}
          deltaGood="down"
          icon={Timer}
          sublabel="Case open to decision"
        />
        <KPICard
          label="Cost per Decision"
          value={`₹${kpiSnapshot.costPerDecision.toFixed(2)}`}
          delta={kpiSnapshot.costPerDecisionDelta}
          deltaGood="down"
          icon={IndianRupee}
          sublabel="Blended compute + review"
        />
      </div>

      <RiskCharts />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FraudFeed />
        </div>
        <TrustHealthCard />
      </div>
    </div>
  );
}
