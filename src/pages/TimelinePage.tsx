import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit2, Check, X, Filter } from "lucide-react";

interface Milestone {
  id: string;
  year: number;
  title: string;
  desc: string;
  skill: string;
  color: "neon-blue" | "neon-purple" | "neon-pink" | "neon-green";
}

const defaultMilestones: Milestone[] = [
  { id: "1", year: 2026, title: "Master React Ecosystem", desc: "Complete advanced React patterns, state management, and testing.", skill: "Programming", color: "neon-blue" },
  { id: "2", year: 2027, title: "Land First Tech Role", desc: "Join a startup or tech company as a frontend engineer.", skill: "Programming", color: "neon-blue" },
  { id: "3", year: 2027, title: "UI Design Certification", desc: "Complete a professional UI/UX design course.", skill: "Design", color: "neon-purple" },
  { id: "4", year: 2028, title: "Launch SaaS Product", desc: "Ship a product and acquire first 100 users.", skill: "Business", color: "neon-pink" },
  { id: "5", year: 2028, title: "Lead Design System", desc: "Create and maintain a design system at work.", skill: "Design", color: "neon-purple" },
  { id: "6", year: 2029, title: "Financial Independence", desc: "Build 6-month emergency fund and start investing.", skill: "Personal Growth", color: "neon-green" },
  { id: "7", year: 2030, title: "Senior Engineer", desc: "Reach senior level with architecture and leadership.", skill: "Programming", color: "neon-blue" },
  { id: "8", year: 2031, title: "Start Mentoring", desc: "Mentor 3+ junior developers consistently.", skill: "Personal Growth", color: "neon-green" },
  { id: "9", year: 2032, title: "Tech Lead", desc: "Lead a team and own major product decisions.", skill: "Business", color: "neon-pink" },
];

const skillColors: Record<string, "neon-blue" | "neon-purple" | "neon-pink" | "neon-green"> = {
  "Programming": "neon-blue",
  "Design": "neon-purple",
  "Business": "neon-pink",
  "Personal Growth": "neon-green",
};

const colorValues = {
  "neon-blue": { glow: "hsl(187 100% 50%)", bg: "bg-[hsl(187,100%,50%)]", text: "text-[hsl(187,100%,50%)]", dot: "hsl(187 100% 50%)" },
  "neon-purple": { glow: "hsl(271 76% 53%)", bg: "bg-[hsl(271,76%,53%)]", text: "text-[hsl(271,76%,53%)]", dot: "hsl(271 76% 53%)" },
  "neon-pink": { glow: "hsl(338 100% 59%)", bg: "bg-[hsl(338,100%,59%)]", text: "text-[hsl(338,100%,59%)]", dot: "hsl(338 100% 59%)" },
  "neon-green": { glow: "hsl(150 100% 50%)", bg: "bg-[hsl(150,100%,50%)]", text: "text-[hsl(150,100%,50%)]", dot: "hsl(150 100% 50%)" },
};

const skillOptions = ["Programming", "Design", "Business", "Personal Growth"];

export default function TimelinePage() {
  const [milestones, setMilestones] = useState<Milestone[]>(defaultMilestones);
  const [filterSkill, setFilterSkill] = useState<string>("All");
  const [editing, setEditing] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newMilestone, setNewMilestone] = useState({ year: new Date().getFullYear(), title: "", desc: "", skill: "Programming" });

  const filteredMilestones = useMemo(() => {
    const filtered = filterSkill === "All" ? milestones : milestones.filter(m => m.skill === filterSkill);
    return filtered.sort((a, b) => a.year - b.year);
  }, [milestones, filterSkill]);

  const addMilestone = () => {
    if (!newMilestone.title.trim()) return;
    const color = skillColors[newMilestone.skill] || "neon-blue";
    setMilestones([...milestones, {
      id: `m-${Date.now()}`,
      year: newMilestone.year,
      title: newMilestone.title.trim(),
      desc: newMilestone.desc.trim(),
      skill: newMilestone.skill,
      color,
    }]);
    setNewMilestone({ year: new Date().getFullYear(), title: "", desc: "", skill: "Programming" });
    setShowAdd(false);
  };

  const removeMilestone = (id: string) => setMilestones(m => m.filter(x => x.id !== id));

  const updateMilestone = (id: string, updates: Partial<Milestone>) => {
    setMilestones(ms => ms.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const years = [...new Set(filteredMilestones.map(m => m.year))].sort();

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-gradient-neon">Life Timeline</h1>
            <p className="text-sm text-muted-foreground mt-1">Your personalized skill-based journey</p>
          </div>
          <Button
            size="sm"
            onClick={() => setShowAdd(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Milestone
          </Button>
        </motion.div>

        {/* Skill filter */}
        <div className="flex gap-2 flex-wrap items-center">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {["All", ...skillOptions].map((s) => (
            <button
              key={s}
              onClick={() => setFilterSkill(s)}
              className={`px-3 py-1 rounded-full text-xs font-display tracking-wider transition-all ${
                filterSkill === s
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "glass-panel text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Add milestone form */}
        <AnimatePresence>
          {showAdd && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-panel-glow p-5 space-y-3"
            >
              <h3 className="font-display text-xs tracking-widest text-muted-foreground uppercase">New Milestone</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Year</label>
                  <Input
                    type="number"
                    value={newMilestone.year}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, year: parseInt(e.target.value) || new Date().getFullYear() }))}
                    className="bg-background/50 border-border/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Title</label>
                  <Input
                    value={newMilestone.title}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Milestone title..."
                    className="bg-background/50 border-border/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Skill Category</label>
                  <select
                    value={newMilestone.skill}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, skill: e.target.value }))}
                    className="w-full h-10 rounded-md border border-border/50 bg-background/50 px-3 text-sm text-foreground"
                  >
                    {skillOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Description</label>
                <Textarea
                  value={newMilestone.desc}
                  onChange={(e) => setNewMilestone(prev => ({ ...prev, desc: e.target.value }))}
                  placeholder="Describe this milestone..."
                  className="bg-background/50 border-border/50 min-h-[60px]"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={addMilestone} size="sm">
                  <Check className="w-4 h-4 mr-1" /> Add
                </Button>
                <Button onClick={() => setShowAdd(false)} size="sm" variant="ghost">
                  Cancel
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Timeline by year */}
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border/30" />

          {years.map((year) => {
            const yearMilestones = filteredMilestones.filter(m => m.year === year);
            return (
              <div key={year} className="mb-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative pl-12 mb-3"
                >
                  <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" style={{ boxShadow: "0 0 8px hsl(187 100% 50%)" }} />
                  </div>
                  <span className="font-display text-lg font-bold text-primary">{year}</span>
                </motion.div>

                <div className="space-y-2">
                  {yearMilestones.map((m, i) => {
                    const cv = colorValues[m.color];
                    const isEditing = editing === m.id;

                    return (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="relative pl-12 group"
                      >
                        <div
                          className="absolute left-[13px] top-4 w-3 h-3 rounded-full"
                          style={{ backgroundColor: cv.dot, boxShadow: `0 0 6px ${cv.dot}80` }}
                        />
                        <div className="absolute left-[18px] top-[22px] w-[22px] h-px bg-border/40" />

                        <div className="glass-panel p-4 hover:bg-muted/20 transition-colors border-l-2" style={{ borderLeftColor: `${cv.dot}60` }}>
                          {isEditing ? (
                            <EditMilestoneForm
                              milestone={m}
                              onSave={(updates) => { updateMilestone(m.id, updates); setEditing(null); }}
                              onCancel={() => setEditing(null)}
                            />
                          ) : (
                            <>
                              <div className="flex items-start justify-between">
                                <div>
                                  <span
                                    className="text-[9px] px-2 py-0.5 rounded-full font-display tracking-wider uppercase"
                                    style={{ backgroundColor: `${cv.dot}15`, color: cv.dot }}
                                  >
                                    {m.skill}
                                  </span>
                                  <h3 className="text-sm font-semibold text-foreground mt-1.5">{m.title}</h3>
                                  <p className="text-xs text-muted-foreground mt-1">{m.desc}</p>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => setEditing(m.id)} className="p-1 text-muted-foreground hover:text-primary">
                                    <Edit2 className="w-3 h-3" />
                                  </button>
                                  <button onClick={() => removeMilestone(m.id)} className="p-1 text-muted-foreground hover:text-destructive">
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {filteredMilestones.length === 0 && (
            <div className="pl-12 py-8 text-center">
              <p className="text-muted-foreground text-sm">No milestones for this skill yet</p>
              <Button size="sm" variant="outline" className="mt-2" onClick={() => setShowAdd(true)}>
                <Plus className="w-4 h-4 mr-1" /> Create One
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function EditMilestoneForm({
  milestone,
  onSave,
  onCancel,
}: {
  milestone: Milestone;
  onSave: (updates: Partial<Milestone>) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(milestone.title);
  const [desc, setDesc] = useState(milestone.desc);
  const [year, setYear] = useState(milestone.year);
  const [skill, setSkill] = useState(milestone.skill);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <Input value={year} type="number" onChange={(e) => setYear(parseInt(e.target.value) || year)} className="text-xs h-8 bg-background/50" />
        <Input value={title} onChange={(e) => setTitle(e.target.value)} className="text-xs h-8 bg-background/50 col-span-2" />
      </div>
      <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="text-xs bg-background/50 min-h-[40px]" />
      <select
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
        className="w-full h-8 rounded-md border border-border/50 bg-background/50 px-2 text-xs text-foreground"
      >
        {skillOptions.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <div className="flex gap-2">
        <Button size="sm" className="h-7 text-xs" onClick={() => onSave({ title, desc, year, skill, color: skillColors[skill] || "neon-blue" })}>
          <Check className="w-3 h-3 mr-1" /> Save
        </Button>
        <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={onCancel}>
          <X className="w-3 h-3 mr-1" /> Cancel
        </Button>
      </div>
    </div>
  );
}
