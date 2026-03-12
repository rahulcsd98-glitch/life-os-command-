import { ReactNode } from "react";
import CyberSidebar from "./CyberSidebar";
import ParticleBackground from "./ParticleBackground";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background cyber-grid">
      <ParticleBackground />
      <CyberSidebar />
      <main className="flex-1 overflow-y-auto scrollbar-cyber relative z-10">
        {children}
      </main>
    </div>
  );
}
