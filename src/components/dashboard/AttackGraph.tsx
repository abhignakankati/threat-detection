import { useCallback } from 'react';
import ReactFlow, {
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Position,
    MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useThreatStore } from '@/store/useThreatStore';

// Custom node styles could be added here

export default function AttackGraph() {
    const { chains } = useThreatStore();

    // Convert first chain to nodes/edges for demo
    // In a real app, we might select a chain to view
    const chain = chains[0]; // Just showing the first one for now

    if (!chain) {
        return (
            <Card className="col-span-1 lg:col-span-4 border-muted bg-card/50 backdrop-blur-sm h-[400px]">
                <CardHeader>
                    <CardTitle>Attack Chain Visualization</CardTitle>
                </CardHeader>
                <CardContent className="h-full flex items-center justify-center text-muted-foreground">
                    No active attack chains detected.
                </CardContent>
            </Card>
        );
    }

    // Generate nodes from stages
    const nodesPayload = chain.stages.map((stage, index) => ({
        id: `node-${index}`,
        type: 'default',
        data: { label: `${stage.stage}\n${stage.techniques.join(', ')}` },
        position: { x: index * 250 + 50, y: 150 },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
        style: {
            background: '#1A1F3A',
            color: '#fff',
            border: '1px solid #00D9FF',
            borderRadius: '8px',
            padding: '10px',
            width: 180
        }
    }));

    const edgesPayload = chain.stages.slice(0, -1).map((_, index) => ({
        id: `edge-${index}`,
        source: `node-${index}`,
        target: `node-${index + 1}`,
        animated: true,
        style: { stroke: '#FF3B30' },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#FF3B30',
        },
    }));

    return (
        <Card className="col-span-1 lg:col-span-4 border-muted bg-card/50 backdrop-blur-sm h-[400px]">
            <CardHeader>
                <CardTitle>Attack Chain: {chain.chainId}</CardTitle>
            </CardHeader>
            <CardContent className="h-[320px] p-0 rounded-b-lg overflow-hidden">
                <ReactFlow
                    nodes={nodesPayload}
                    edges={edgesPayload}
                    fitView
                >
                    <Background color="#2A3055" gap={16} />
                    <Controls />
                </ReactFlow>
            </CardContent>
        </Card>
    );
}
