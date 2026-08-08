import type { Node, Edge } from 'reactflow';
import { customers, sellers, devices, ips, fraudRings, transactions } from '@/data';

export type GraphNodeKind = 'customer' | 'seller' | 'device' | 'ip' | 'ring';

export interface GraphNodeData {
  kind: GraphNodeKind;
  label: string;
  sublabel: string;
  riskBand?: 'low' | 'medium' | 'high' | 'critical';
  entityId: string;
}

// Builds the full graph once. In production this would be a live query against
// the Graph Analysis Engine; here it's derived deterministically from the same
// mock dataset every other page reads, so everything cross-references correctly.
export function buildTrustGraph(): { nodes: Node<GraphNodeData>[]; edges: Edge[] } {
  const nodes: Node<GraphNodeData>[] = [];
  const edges: Edge[] = [];

  const ringNodeIds = new Set<string>();
  fraudRings.forEach((ring) => {
    ring.customerIds.forEach((id) => ringNodeIds.add(id));
    ring.sellerIds.forEach((id) => ringNodeIds.add(id));
    ring.sharedDeviceIds.forEach((id) => ringNodeIds.add(id));
    ring.sharedIpIds.forEach((id) => ringNodeIds.add(id));
  });

  // Ring markers
  fraudRings.forEach((ring, i) => {
    nodes.push({
      id: ring.id,
      type: 'trustNode',
      position: { x: 40, y: 60 + i * 260 },
      data: { kind: 'ring', label: ring.label, sublabel: `${ring.customerIds.length + ring.sellerIds.length} members`, riskBand: 'critical', entityId: ring.id },
    });
  });

  // Layout in loose columns by entity type for a readable initial graph
  const colX = { ring: 40, ip: 300, device: 560, customer: 820, seller: 1080 };
  const colCounters: Record<string, number> = { ip: 0, device: 0, customer: 0, seller: 0 };

  ips.forEach((ip) => {
    nodes.push({
      id: ip.id,
      type: 'trustNode',
      position: { x: colX.ip, y: 40 + colCounters.ip * 110 },
      data: {
        kind: 'ip',
        label: ip.address,
        sublabel: ip.reputation === 'known-proxy' ? 'Known proxy' : ip.reputation,
        riskBand: ip.reputation === 'known-proxy' ? 'critical' : ip.reputation === 'flagged' ? 'high' : 'low',
        entityId: ip.id,
      },
    });
    colCounters.ip += 1;
    ip.linkedDeviceIds.forEach((devId) => {
      edges.push({ id: `${ip.id}-${devId}`, source: ip.id, target: devId, animated: ip.reputation === 'known-proxy' });
    });
  });

  devices.forEach((dev) => {
    const sharedByMultiple = dev.linkedCustomerIds.length > 1;
    nodes.push({
      id: dev.id,
      type: 'trustNode',
      position: { x: colX.device, y: 40 + colCounters.device * 110 },
      data: {
        kind: 'device',
        label: dev.fingerprint,
        sublabel: sharedByMultiple ? `Shared by ${dev.linkedCustomerIds.length} accounts` : dev.os,
        riskBand: sharedByMultiple ? 'critical' : 'low',
        entityId: dev.id,
      },
    });
    colCounters.device += 1;
    dev.linkedCustomerIds.forEach((custId) => {
      edges.push({ id: `${dev.id}-${custId}`, source: dev.id, target: custId, animated: sharedByMultiple });
    });
  });

  customers.forEach((cust) => {
    nodes.push({
      id: cust.id,
      type: 'trustNode',
      position: { x: colX.customer, y: 40 + colCounters.customer * 110 },
      data: { kind: 'customer', label: cust.name, sublabel: cust.id, riskBand: cust.riskBand, entityId: cust.id },
    });
    colCounters.customer += 1;
  });

  sellers.forEach((sel) => {
    nodes.push({
      id: sel.id,
      type: 'trustNode',
      position: { x: colX.seller, y: 40 + colCounters.seller * 130 },
      data: { kind: 'seller', label: sel.name, sublabel: sel.category, riskBand: sel.riskBand, entityId: sel.id },
    });
    colCounters.seller += 1;
  });

  // Customer -> Seller edges from real transactions (dedup)
  const seenTxnEdges = new Set<string>();
  transactions.forEach((t) => {
    const key = `${t.customerId}-${t.sellerId}`;
    if (seenTxnEdges.has(key)) return;
    seenTxnEdges.add(key);
    edges.push({
      id: `txn-${key}`,
      source: t.customerId,
      target: t.sellerId,
      animated: t.status === 'flagged',
      style: t.status === 'flagged' ? { stroke: 'var(--color-critical)' } : undefined,
    });
  });

  // Ring membership edges (dashed, connecting ring marker to its members)
  fraudRings.forEach((ring) => {
    [...ring.customerIds, ...ring.sellerIds, ...ring.sharedDeviceIds, ...ring.sharedIpIds].forEach((memberId) => {
      edges.push({
        id: `${ring.id}-${memberId}`,
        source: ring.id,
        target: memberId,
        style: { stroke: 'var(--color-critical)', strokeDasharray: '4 3', opacity: 0.5 },
      });
    });
  });

  return { nodes, edges };
}

export function getRingMemberIds(ringId: string): Set<string> {
  const ring = fraudRings.find((r) => r.id === ringId);
  if (!ring) return new Set();
  return new Set([ring.id, ...ring.customerIds, ...ring.sellerIds, ...ring.sharedDeviceIds, ...ring.sharedIpIds]);
}
