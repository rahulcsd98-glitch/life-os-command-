import { useState } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";

interface SkillNode {
  id: string;
  label: string;
  unlocked: boolean;
  children?: SkillNode[];
}

const skillTreeData: SkillNode[] = [
  {
    id: "prog",
    label: "Programming",
    unlocked: true,
    children: [
      {
        id: "web",
        label: "Web Development",
        unlocked: true,
        children: [
          { id: "html", label: "HTML", unlocked: true },
          { id: "css", label: "CSS", unlocked: true },
          { id: "react", label: "React", unlocked: true },
          { id: "nextjs", label: "Next.js", unlocked: false },
        ],
      },
      {
        id: "ds",
        label: "Data Science",
        unlocked: false,
        children: [
          { id: "python", label: "Python", unlocked: false },
          { id: "ml", label: "Machine Learning", unlocked: false },
        ],
      },
    ],
  },
  {
    id: "design",
    label: "Design",
    unlocked: true,
    children: [
      { id: "ui", label: "UI Design", unlocked: true },
      { id: "ux", label: "UX Research", unlocked: false },
      { id: "motion", label: "Motion Design", unlocked: false },
    ],
  },
  {
    id: "business",
    label: "Business",
    unlocked: false,
    children: [
      { id: "marketing", label: "Marketing", unlocked: false },
      { id: "finance", label: "Finance", unlocked: false },
    ],
  },
];

function NodeCard({ node, depth = 0 }: { node: SkillNode; depth?: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="flex flex-col items-start">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: depth * 0.1, duration: 0.4 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-300 ${
          node.unlocked
            ? "glass-panel-glow text-foreground"
            : "glass-panel text-muted-foreground opacity-60"
        } ${hovered ? "scale-105" : ""}`}
        style={
          node.unlocked && hovered
            ? { boxShadow: "0 0 20px hsl(var(--neon-blue) / 0.3), 0 0 40px hsl(var(--neon-blue) / 0.1)" }
            : {}
        }
      >
        <div className="flex items-center gap-2">
          <div className={node.unlocked ? "glow-dot" : "w-2 h-2 rounded-full bg-muted-foreground/30"} />
          <span className="text-sm font-medium">{node.label}</span>
        </div>
        {node.unlocked && (
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-neon-green shadow-[0_0_6px_hsl(var(--neon-green))]" />
        )}
      </motion.div>

      {node.children && node.children.length > 0 && (
        <div className="ml-6 mt-2 pl-4 border-l border-border/30 space-y-2">
          {node.children.map((child) => (
            <div key={child.id} className="relative">
              <div className="absolute -left-4 top-4 w-3 h-px bg-border/50" />
              <NodeCard node={child} depth={depth + 1} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SkillTreePage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Skill Tree</h1>
          <p className="text-sm text-muted-foreground mt-1">Your progression through knowledge domains</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillTreeData.map((tree) => (
            <motion.div
              key={tree.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-6"
            >
              <NodeCard node={tree} />
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
