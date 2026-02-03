// app/creator/CreatorLayoutClient.tsx
"use client";

import { useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import Backdrop from "@/layout/Backdrop";

export default function CreatorLayoutClient({
  children,
  role,
}: {
  children: React.ReactNode;
  role: "CREATOR" | "ADMIN";
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Calculate margin based on client-side state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";

  return (
    <div className="min-h-screen xl:flex">
      <AppSidebar role={role} />
      <Backdrop />
      
      <div className={`flex-1 transition-all duration-300 ease-in-out ${mainContentMargin}`}>
        <AppHeader />
        <main className="p-4 mx-auto max-w-screen-2xl md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}