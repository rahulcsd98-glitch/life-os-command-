import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { month: "Jan", income: 4200, expense: 2800, saved: 1400 },
  { month: "Feb", income: 4200, expense: 3100, saved: 1100 },
  { month: "Mar", income: 4500, expense: 2600, saved: 1900 },
  { month: "Apr", income: 4500, expense: 3000, saved: 1500 },
  { month: "May", income: 5000, expense: 2900, saved: 2100 },
  { month: "Jun", income: 5000, expense: 3200, saved: 1800 },
];

const breakdown = [
  { name: "Housing", value: 1200, color: "#00F5FF" },
  { name: "Food", value: 600, color: "#8A2BE2" },
  { name: "Transport", value: 300, color: "#FF2E88" },
  { name: "Entertainment", value: 400, color: "#00FF80" },
  { name: "Savings", value: 1500, color: "#FFD700" },
];

export default function FinancePage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-gradient-neon">Financial Projection</h1>
          <p className="text-sm text-muted-foreground mt-1">Track income, expenses, and savings growth</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel-glow p-5"
          >
            <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Monthly Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 10% 18%)" />
                <XAxis dataKey="month" stroke="hsl(220 10% 50%)" tick={{ fontSize: 11 }} />
                <YAxis stroke="hsl(220 10% 50%)" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(240 12% 8% / 0.9)",
                    border: "1px solid hsl(187 100% 50% / 0.2)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="income" fill="#00F5FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#FF2E88" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" fill="#00FF80" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel-glow p-5"
          >
            <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">Expense Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={breakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {breakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(240 12% 8% / 0.9)",
                    border: "1px solid hsl(187 100% 50% / 0.2)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
              {breakdown.map((b) => (
                <div key={b.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: b.color }} />
                  <span className="text-xs text-muted-foreground">{b.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
