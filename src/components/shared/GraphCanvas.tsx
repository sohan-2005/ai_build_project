import { useMemo, useCallback, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type NodeMouseHandler,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { TrustNode } from './TrustNode';
import type { GraphNodeData } from '@/lib/graphBuilder';

const nodeTypes = { trustNode: TrustNode };

interface GraphCanvasProps {
  nodes: Node<GraphNodeData>[];
  edges: Edge[];
  highlightedIds?: Set<string>; // dims everything else when provided
  onNodeClick?: (nodeId: string, data: GraphNodeData) => void;
  height?: number | string;
}

export function GraphCanvas({ nodes, edges, highlightedIds, onNodeClick, height = 560 }: GraphCanvasProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const styledNodes = useMemo(() => {
    return nodes.map((n) => {
      const dimmed = highlightedIds && highlightedIds.size > 0 && !highlightedIds.has(n.id);
      return { ...n, selected: n.id === selectedId, style: { opacity: dimmed ? 0.25 : 1 } };
    });
  }, [nodes, highlightedIds, selectedId]);

  const styledEdges = useMemo(() => {
    return edges.map((e) => {
      const dimmed =
        highlightedIds &&
        highlightedIds.size > 0 &&
        !(highlightedIds.has(e.source) && highlightedIds.has(e.target));
      return { ...e, style: { ...e.style, opacity: dimmed ? 0.08 : (e.style as any)?.opacity ?? 0.6 } };
    });
  }, [edges, highlightedIds]);

  const handleNodeClick: NodeMouseHandler = useCallback(
    (_evt, node) => {
      setSelectedId(node.id);
      onNodeClick?.(node.id, node.data as GraphNodeData);
    },
    [onNodeClick]
  );

  return (
    <div style={{ height }} className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]">
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        fitView
        proOptions={{ hideAttribution: true }}
        minZoom={0.3}
        maxZoom={1.5}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="var(--color-border)" />
        <Controls showInteractive={false} className="[&>button]:border-[var(--color-border)] [&>button]:bg-[var(--color-surface)] [&>button]:fill-[var(--color-text-dim)]" />
        <MiniMap
          pannable
          zoomable
          maskColor="rgba(10,14,20,0.7)"
          style={{ background: 'var(--color-surface)' }}
          nodeColor={() => 'var(--color-border)'}
        />
      </ReactFlow>
    </div>
  );
}
