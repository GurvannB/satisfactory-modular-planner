"use client";

import '@xyflow/react/dist/style.css';
import {
    addEdge,
    applyEdgeChanges,
    applyNodeChanges,
    Background,
    Connection,
    Controls,
    Edge,
    EdgeChange,
    MarkerType,
    Node,
    NodeChange,
    ReactFlow,
    ReactFlowProvider
} from "@xyflow/react";
import {useCallback, useState} from "react";

export default function FlowWrapper() {
    return (
        <ReactFlowProvider>
            <Flow/>
        </ReactFlowProvider>
    );
}

const initialNodes = [
    {
        id: '1',
        data: {label: 'Node 1'},
        position: {x: 0, y: 0},
        width: 100,
        height: 40,
    },
    {
        id: '2',
        data: {label: 'Node 2'},
        position: {x: 0, y: 100},
        width: 100,
        height: 40,
    },
];

const initialEdges: Edge[] = [
    {
        id: 'e1-2',
        source: '1',
        target: '2',
        markerEnd: {
            type: MarkerType.ArrowClosed,
        }
    },
];

function Flow() {
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [edges, setEdges] = useState<Edge[]>(initialEdges);

    const handleNodesChange = useCallback((changes: NodeChange[]) => setNodes((prev) => applyNodeChanges(changes, prev)), []);
    const handleEdgesChange = useCallback((changes: EdgeChange[]) => setEdges((prev) => applyEdgeChanges(changes, prev)), []);
    const handleConnect = useCallback((connection: Connection) => setEdges((prev) => addEdge(connection, prev)), []);

    return (
        <ReactFlow nodes={nodes}
                   edges={edges}
                   onNodesChange={handleNodesChange}
                   onEdgesChange={handleEdgesChange}
                   onConnect={handleConnect}
                   fitView={true}
                   snapGrid={[10, 10]}
                   snapToGrid={true}
                   fitViewOptions={{
                       maxZoom: 1.5,
                   }}
                   defaultEdgeOptions={{
                       markerEnd: {
                           type: MarkerType.ArrowClosed,
                       }
                   }}
        >
            <Controls/>
            <Background/>
        </ReactFlow>
    )
}
