"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
} from "../icons/index";

// 1. Updated NavItem to include allowed roles
type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  roles?: ('ADMIN' | 'CREATOR')[]; // Optional: restrict items to specific roles
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

interface AppSidebarProps {
  role: 'ADMIN' | 'CREATOR'; 
}

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/creator/dashboard",
    roles: ['CREATOR', 'ADMIN']
  },
  {
    icon: <BoxCubeIcon />,
    name: "My Games",
    path: "/creator/games",
    roles: ['CREATOR']
  },
  {
    icon: <PieChartIcon />,
    name: "Analytics",
    path: "/creator/analytics",
    roles: ['CREATOR', 'ADMIN']
  },
  {
    icon: <TableIcon />,
    name: "Earnings",
    path: "/creator/earnings",
    roles: ['CREATOR']
  },
  {
    icon: <UserCircleIcon />,
    name: "Profile",
    path: "/creator/profile",
    roles: ['CREATOR']
  },
];

const othersItems: NavItem[] = [
  {
    icon: <PieChartIcon />,
    name: "Analyticss",
    path: "/analytics",
    roles: ['ADMIN', 'CREATOR']
  },
];

// 2. FIXED: Added <AppSidebarProps> and destructured { role }
const AppSidebar: React.FC<AppSidebarProps> = ({ role }) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  // 3. Logic to filter items based on the passed role
  const filteredNavItems = navItems.filter(item => 
    !item.roles || item.roles.includes(role)
  );
  
  const filteredOthersItems = othersItems.filter(item => 
    !item.roles || item.roles.includes(role)
  );

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prev) => 
      prev?.type === menuType && prev?.index === index ? null : { type: menuType, index }
    );
  };

  // Helper to render items (using filtered lists)
  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
             <button
                onClick={() => handleSubmenuToggle(index, menuType)}
                className={`menu-item group ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-active"
                    : "menu-item-inactive"
                } cursor-pointer ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"}`}
             >
               <span className={openSubmenu?.type === menuType && openSubmenu?.index === index ? "menu-item-icon-active" : "menu-item-icon-inactive"}>
                 {nav.icon}
               </span>
               {(isExpanded || isHovered || isMobileOpen) && <span className="menu-item-text">{nav.name}</span>}
               {(isExpanded || isHovered || isMobileOpen) && (
                 <ChevronDownIcon className={`ml-auto w-5 h-5 transition-transform ${openSubmenu?.type === menuType && openSubmenu?.index === index ? "rotate-180" : ""}`} />
               )}
             </button>
          ) : (
            nav.path && (
              <Link href={nav.path} className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"}`}>
                <span className={isActive(nav.path) ? "menu-item-icon-active" : "menu-item-icon-inactive"}>
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && <span className="menu-item-text">{nav.name}</span>}
              </Link>
            )
          )}
          {/* Submenu Logic remains same... */}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 h-screen transition-all duration-300 z-50 border-r border-gray-200 
        ${isExpanded || isMobileOpen || isHovered ? "w-[290px]" : "w-[90px]"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`py-8 flex ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"}`}>
        <span className="text-blue-600 font-bold">
           {isExpanded || isHovered || isMobileOpen ? "CREATOR HUB" : "CH"}
        </span>
      </div>

      <div className="flex flex-col overflow-y-auto no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-4 text-xs text-gray-400 uppercase">
                {isExpanded || isHovered || isMobileOpen ? "Menu" : <HorizontaLDots />}
              </p>
              {renderMenuItems(filteredNavItems, "main")}
            </div>
            <div>
               <p className="mb-4 text-xs text-gray-400 uppercase">
                {isExpanded || isHovered || isMobileOpen ? "Others" : <HorizontaLDots />}
              </p>
              {renderMenuItems(filteredOthersItems, "others")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;