import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type OnNodeClick,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import CharacterNode from "./CharacterNode";
import type { FamilyNode } from "../types";

const SAMPLE_NODES: Node[] = [
  {
    id: "1",
    type: "character",
    position: { x: 400, y: 0 },
    data: {
      id: "1",
      name: "Tywin Lannister",
      aliases: ["The Old Lion"],
      titles: ["Lord of Casterly Rock", "Warden of the West", "Hand of the King"],
      born: "242 AC",
      died: "300 AC",
      culture: "Westerman",
      gender: "Male",
      father: null,
      mother: null,
      spouse: "Joanna Lannister",
      children: ["2", "3", "4"],
      allegiances: ["House Lannister"],
      books: [],
      playedBy: ["Charles Dance"],
    } satisfies FamilyNode,
  },
  {
    id: "2",
    type: "character",
    position: { x: 100, y: 200 },
    data: {
      id: "2",
      name: "Cersei Lannister",
      aliases: ["Light of the West"],
      titles: ["Queen of the Seven Kingdoms"],
      born: "266 AC",
      died: "",
      culture: "Westerman",
      gender: "Female",
      father: "1",
      mother: null,
      spouse: "Robert Baratheon",
      children: [],
      allegiances: ["House Lannister"],
      books: [],
      playedBy: ["Lena Headey"],
    } satisfies FamilyNode,
  },
  {
    id: "3",
    type: "character",
    position: { x: 400, y: 200 },
    data: {
      id: "3",
      name: "Jaime Lannister",
      aliases: ["Kingslayer"],
      titles: ["Ser", "Lord Commander of the Kingsguard"],
      born: "266 AC",
      died: "",
      culture: "Westerman",
      gender: "Male",
      father: "1",
      mother: null,
      spouse: null,
      children: [],
      allegiances: ["House Lannister"],
      books: [],
      playedBy: ["Nikolaj Coster-Waldau"],
    } satisfies FamilyNode,
  },
  {
    id: "4",
    type: "character",
    position: { x: 700, y: 200 },
    data: {
      id: "4",
      name: "Tyrion Lannister",
      aliases: ["The Imp", "Halfman"],
      titles: ["Hand of the Queen"],
      born: "273 AC",
      died: "",
      culture: "Westerman",
      gender: "Male",
      father: "1",
      mother: null,
      spouse: null,
      children: [],
      allegiances: ["House Lannister"],
      books: [],
      playedBy: ["Peter Dinklage"],
    } satisfies FamilyNode,
  },
];

const SAMPLE_EDGES: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#22c55e" },
  },
  {
    id: "e1-3",
    source: "1",
    target: "3",
    animated: true,
    style: { stroke: "#22c55e" },
  },
  {
    id: "e1-4",
    source: "1",
    target: "4",
    animated: true,
    style: { stroke: "#22c55e" },
  },
];

interface Props {
  onNodeSelect: (character: FamilyNode) => void;
}

export default function FamilyTree({ onNodeSelect }: Props) {
  const nodeTypes = useMemo(() => ({ character: CharacterNode }), []);
  const [nodes, , onNodesChange] = useNodesState(SAMPLE_NODES);
  const [edges, , onEdgesChange] = useEdgesState(SAMPLE_EDGES);

  const handleNodeClick: OnNodeClick = useCallback(
    (_event, node) => {
      onNodeSelect(node.data as FamilyNode);
    },
    [onNodeSelect]
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={handleNodeClick}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3 }}
      className="bg-slate-950"
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color="#334155"
      />
      <Controls
        className="!rounded-lg !border-slate-700 !bg-slate-800 [&>button]:!border-slate-700 [&>button]:!bg-slate-800 [&>button]:!fill-parchment [&>button:hover]:!bg-slate-700"
      />
      <MiniMap
        nodeColor="#22c55e"
        maskColor="rgba(15, 23, 42, 0.8)"
        className="!rounded-lg !border-slate-700 !bg-slate-900"
      />
    </ReactFlow>
  );
}
