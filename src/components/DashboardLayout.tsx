import { ReactNode } from "react";
import CyberSidebar from "./CyberSidebar";
import ParticleBackground from "./ParticleBackground";
import CommandBar from "./CommandBar";
import GlowCursor from "./GlowCursor";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background cyber-grid">
      <GlowCursor />
      <ParticleBackground />
      <CyberSidebar />
      <CommandBar />
      <main className="h-full overflow-y-auto scrollbar-cyber relative z-10 pl-[80px] pt-16">
        {children}
      </main>
    </div>
  );
}
