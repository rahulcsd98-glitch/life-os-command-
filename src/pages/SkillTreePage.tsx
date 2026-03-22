import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Lock, Unlock, ChevronDown, ChevronRight, Sparkles, X } from "lucide-react";

interface SkillNode {
  id: string;
  label: string;
  unlocked: boolean;
  level?: number;
  children?: SkillNode[];
}

interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  color: "neon-blue" | "neon-purple" | "neon-pink" | "neon-green";
  skills: SkillNode[];
}

const defaultCategories: SkillCategory[] = [
  {
    id: "prog",
    label: "Programming",
    icon: "💻",
    color: "neon-blue",
    skills: [
      {
        id: "web", label: "Web Development", unlocked: true, level: 3,
        children: [
          { id: "html", label: "HTML", unlocked: true, level: 5 },
          { id: "css", label: "CSS", unlocked: true, level: 4 },
          { id: "react", label: "React", unlocked: true, level: 3 },
          { id: "nextjs", label: "Next.js", unlocked: false, level: 0 },
        ],
      },
      {
        id: "ds", label: "Data Science", unlocked: false, level: 0,
        children: [
          { id: "python", label: "Python", unlocked: false, level: 0 },
          { id: "ml", label: "Machine Learning", unlocked: false, level: 0 },
        ],
      },
      { id: "devops", label: "DevOps", unlocked: false, level: 0 },
    ],
  },
  {
    id: "design",
    label: "Design",
    icon: "🎨",
    color: "neon-purple",
    skills: [
      { id: "ui", label: "UI Design", unlocked: true, level: 4 },
      { id: "ux", label: "UX Research", unlocked: false, level: 0 },
      { id: "motion-d", label: "Motion Design", unlocked: false, level: 0 },
      { id: "figma", label: "Figma", unlocked: true, level: 3 },
    ],
  },
  {
    id: "business",
    label: "Business",
    icon: "📊",
    color: "neon-pink",
    skills: [
      { id: "marketing", label: "Marketing", unlocked: false, level: 0 },
      { id: "finance-s", label: "Finance", unlocked: false, level: 0 },
      { id: "leadership", label: "Leadership", unlocked: false, level: 0 },
    ],
  },
  {
    id: "personal",
    label: "Personal Growth",
    icon: "🧠",
    color: "neon-green",
    skills: [
      { id: "meditation", label: "Meditation", unlocked: true, level: 2 },
      { id: "reading", label: "Reading", unlocked: true, level: 3 },
      { id: "fitness", label: "Fitness", unlocked: true, level: 2 },
    ],
  },
];

const colorMap = {
  "neon-blue": { glow: "hsl(187 100% 50%)", bg: "bg-[hsl(187,100%,50%)]", text: "text-[hsl(187,100%,50%)]", border: "border-[hsl(187,100%,50%/0.3)]" },
  "neon-purple": { glow: "hsl(271 76% 53%)", bg: "bg-[hsl(271,76%,53%)]", text: "text-[hsl(271,76%,53%)]", border: "border-[hsl(271,76%,53%/0.3)]" },
  "neon-pink": { glow: "hsl(338 100% 59%)", bg: "bg-[hsl(338,100%,59%)]", text: "text-[hsl(338,100%,59%)]", border: "border-[hsl(338,100%,59%/0.3)]" },
  "neon-green": { glow: "hsl(150 100% 50%)", bg: "bg-[hsl(150,100%,50%)]", text: "text-[hsl(150,100%,50%)]", border: "border-[hsl(150,100%,50%/0.3)]" },
};

function LevelBar({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex gap-0.5 mt-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-1 w-3 rounded-full transition-all"
          style={{
            backgroundColor: i <= level ? color : "hsl(240 10% 18%)",
            boxShadow: i <= level ? `0 0 4px ${color}` : "none",
          }}
        />
      ))}
    </div>
  );
}

function SkillNodeCard({
  node,
  color,
  depth = 0,
}: {
  node: SkillNode;
  color: "neon-blue" | "neon-purple" | "neon-pink" | "neon-green";
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(depth === 0);
  const c = colorMap[color];
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: depth * 0.05 }}
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group
          ${node.unlocked ? "glass-panel-glow hover:scale-[1.02]" : "glass-panel opacity-50"}`}
        style={node.unlocked ? { borderColor: `${c.glow}20` } : {}}
        whileHover={node.unlocked ? { y: -1 } : {}}
      >
        {hasChildren ? (
          expanded ? <ChevronDown className="w-3 h-3 text-muted-foreground" /> : <ChevronRight className="w-3 h-3 text-muted-foreground" />
        ) : (
          <div className="w-3" />
        )}
        {node.unlocked ? (
          <Unlock className="w-3 h-3" style={{ color: c.glow }} />
        ) : (
          <Lock className="w-3 h-3 text-muted-foreground/50" />
        )}
        <span className="text-xs font-medium flex-1">{node.label}</span>
        {node.level !== undefined && <LevelBar level={node.level} color={c.glow} />}
      </motion.div>

      <AnimatePresence>
        {expanded && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="ml-4 mt-1 pl-3 border-l border-border/20 space-y-1"
          >
            {node.children!.map((child) => (
              <SkillNodeCard key={child.id} node={child} color={color} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SkillTreePage() {
  const [categories, setCategories] = useState<SkillCategory[]>(defaultCategories);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newSkillInputs, setNewSkillInputs] = useState<Record<string, string>>({});
  const [showAddSkill, setShowAddSkill] = useState<Record<string, boolean>>({});

  const addCategory = () => {
    if (!newCategoryName.trim()) return;
    const colors: Array<"neon-blue" | "neon-purple" | "neon-pink" | "neon-green"> = ["neon-blue", "neon-purple", "neon-pink", "neon-green"];
    const newCat: SkillCategory = {
      id: `custom-${Date.now()}`,
      label: newCategoryName.trim(),
      icon: "⚡",
      color: colors[categories.length % colors.length],
      skills: [],
    };
    setCategories([...categories, newCat]);
    setNewCategoryName("");
    setShowAddCategory(false);
  };

  const addSkillToCategory = (categoryId: string) => {
    const name = newSkillInputs[categoryId]?.trim();
    if (!name) return;
    setCategories(cats =>
      cats.map(cat =>
        cat.id === categoryId
          ? { ...cat, skills: [...cat.skills, { id: `skill-${Date.now()}`, label: name, unlocked: false, level: 0 }] }
          : cat
      )
    );
    setNewSkillInputs(prev => ({ ...prev, [categoryId]: "" }));
    setShowAddSkill(prev => ({ ...prev, [categoryId]: false }));
  };

  const removeCategory = (categoryId: string) => {
    setCategories(cats => cats.filter(c => c.id !== categoryId));
  };

  const totalSkills = categories.reduce((sum, cat) => {
    const count = (nodes: SkillNode[]): number =>
      nodes.reduce((s, n) => s + 1 + (n.children ? count(n.children) : 0), 0);
    return sum + count(cat.skills);
  }, 0);

  const unlockedSkills = categories.reduce((sum, cat) => {
    const count = (nodes: SkillNode[]): number =>
      nodes.reduce((s, n) => s + (n.unlocked ? 1 : 0) + (n.children ? count(n.children) : 0), 0);
    return sum + count(cat.skills);
  }, 0);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-gradient-neon">Skill Tree</h1>
            <p className="text-sm text-muted-foreground mt-1">Your progression through knowledge domains</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="glass-panel px-4 py-2 text-center">
              <p className="text-[10px] font-display tracking-wider text-muted-foreground uppercase">Unlocked</p>
              <p className="text-lg font-bold text-primary">{unlockedSkills}/{totalSkills}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddCategory(true)}
              className="border-primary/30 text-primary hover:bg-primary/10"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Category
            </Button>
          </div>
        </motion.div>

        {/* Add category modal */}
        <AnimatePresence>
          {showAddCategory && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-panel-glow p-4 flex gap-3 items-end"
            >
              <div className="flex-1">
                <label className="text-xs text-muted-foreground font-display tracking-wider uppercase mb-1 block">Category Name</label>
                <Input
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="e.g. Music, Languages, Sports..."
                  className="bg-background/50 border-border/50"
                  onKeyDown={(e) => e.key === "Enter" && addCategory()}
                />
              </div>
              <Button onClick={addCategory} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Sparkles className="w-4 h-4 mr-1" /> Create
              </Button>
              <Button onClick={() => setShowAddCategory(false)} size="sm" variant="ghost">
                Cancel
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skill columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => {
            const c = colorMap[cat.color];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className={`glass-panel p-4 space-y-3 border ${c.border} relative group`}
              >
                {/* Category header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.icon}</span>
                    <h3 className={`font-display text-sm font-bold ${c.text}`}>{cat.label}</h3>
                  </div>
                  {cat.id.startsWith("custom-") && (
                    <button
                      onClick={() => removeCategory(cat.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${c.glow}40, transparent)` }} />

                {/* Skills list */}
                <div className="space-y-1.5 max-h-[400px] overflow-y-auto scrollbar-cyber">
                  {cat.skills.map((skill) => (
                    <SkillNodeCard key={skill.id} node={skill} color={cat.color} />
                  ))}
                  {cat.skills.length === 0 && (
                    <p className="text-xs text-muted-foreground/50 text-center py-4">No skills yet</p>
                  )}
                </div>

                {/* Add skill */}
                <AnimatePresence>
                  {showAddSkill[cat.id] ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-2"
                    >
                      <Input
                        value={newSkillInputs[cat.id] || ""}
                        onChange={(e) => setNewSkillInputs(prev => ({ ...prev, [cat.id]: e.target.value }))}
                        placeholder="Skill name..."
                        className="text-xs h-8 bg-background/50 border-border/50"
                        onKeyDown={(e) => e.key === "Enter" && addSkillToCategory(cat.id)}
                        autoFocus
                      />
                      <Button size="sm" className="h-8 px-2" onClick={() => addSkillToCategory(cat.id)}>
                        <Plus className="w-3 h-3" />
                      </Button>
                    </motion.div>
                  ) : (
                    <button
                      onClick={() => setShowAddSkill(prev => ({ ...prev, [cat.id]: true }))}
                      className="w-full text-xs text-muted-foreground/60 hover:text-primary py-1.5 border border-dashed border-border/30 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Skill
                    </button>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
