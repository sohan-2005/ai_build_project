import { EvidenceTimeline } from '@/components/shared/EvidenceTimeline';
import { IdentityIntelPanel } from '@/components/shared/IdentityIntelPanel';
import type { Case } from '@/data/models';
import { getCustomer, getSeller, getDevice, getIp } from '@/data';

interface EvidenceTabProps {
  caseData: Case;
}

export function EvidenceTab({ caseData }: EvidenceTabProps) {
  const customer = getCustomer(caseData.customerId);
  const seller = getSeller(caseData.sellerId);
  const device = customer ? getDevice(customer.deviceIds[0]) : undefined;
  const ip = device ? getIp(device.ipIds[0]) : undefined;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">Evidence Chain</h3>
        <EvidenceTimeline evidence={caseData.evidence} />
      </div>
      <IdentityIntelPanel ipAddress={ip?.address ?? '0.0.0.0'} gstin={seller?.gstin} email={customer?.email} />
    </div>
  );
}
