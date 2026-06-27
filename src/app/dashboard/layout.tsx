"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNavbar } from "@/components/layout/top-navbar";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktopClosed, setIsDesktopClosed] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} isDesktopClosed={isDesktopClosed} />
      
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNavbar 
          onMenuClick={() => setSidebarOpen(true)} 
          onDesktopToggle={() => setIsDesktopClosed(!isDesktopClosed)}
          isDesktopClosed={isDesktopClosed}
        />
        
        <main className="flex-1 overflow-y-auto no-scrollbar p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
