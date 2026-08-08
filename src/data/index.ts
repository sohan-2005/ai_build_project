export * from './models';
export { customers } from './customers';
export { sellers } from './sellers';
export { deliveryPartners } from './deliveryPartners';
export { devices } from './devices';
export { ips } from './ips';
export { transactions } from './transactions';
export { fraudRings } from './fraudRings';
export { cases } from './cases';
export { standardInvestigationSteps } from './investigationScripts';
export { kpiSnapshot, trustHealth, riskTrend, riskBandDistribution } from './kpis';

import { customers } from './customers';
import { sellers } from './sellers';
import { deliveryPartners } from './deliveryPartners';
import { devices } from './devices';
import { ips } from './ips';
import { transactions } from './transactions';
import { fraudRings } from './fraudRings';
import { cases } from './cases';

// Convenience lookup helpers — every page resolves entities through these
// so the dataset only needs to be "correct" in one place.
export const getCustomer = (id: string) => customers.find((c) => c.id === id);
export const getSeller = (id: string) => sellers.find((s) => s.id === id);
export const getDeliveryPartner = (id: string) => deliveryPartners.find((d) => d.id === id);
export const getDevice = (id: string) => devices.find((d) => d.id === id);
export const getIp = (id: string) => ips.find((i) => i.id === id);
export const getTransaction = (id: string) => transactions.find((t) => t.id === id);
export const getFraudRing = (id: string) => fraudRings.find((r) => r.id === id);
export const getCase = (id: string) => cases.find((c) => c.id === id);
