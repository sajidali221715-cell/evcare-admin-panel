"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  Building2, 
  Package, 
  LogOut,
  Menu
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Employee Management", href: "/dashboard/employees", icon: Users },
  { name: "Vendor Management", href: "/dashboard/vendors", icon: UserSquare2 },
  { name: "Service Centre Management", href: "/dashboard/service-centres", icon: Building2 },
  { name: "Inventory Management", href: "/dashboard/inventory", icon: Package },
];

export function Sidebar({ 
  isOpen, 
  setIsOpen,
  isDesktopClosed = false
}: { 
  isOpen: boolean; 
  setIsOpen: (isOpen: boolean) => void;
  isDesktopClosed?: boolean;
}) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-white shadow-xl transition-all duration-300 ease-in-out lg:static",
          isOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 lg:translate-x-0",
          isDesktopClosed ? "lg:w-20 overflow-hidden" : "lg:w-64"
        )}
      >
        <div className={cn("flex h-20 shrink-0 items-center border-b border-border", isDesktopClosed ? "justify-center px-0" : "px-6")}>
          {isDesktopClosed ? (
            <Image
              src="/mini-logo.png"
              alt="EV Logo"
              width={32}
              height={32}
              className="object-contain hidden lg:block"
            />
          ) : (
            <Image
              src="/logo.png"
              alt="EVCARE"
              width={140}
              height={40}
              className="object-contain"
              style={{ width: 'auto', height: 'auto' }}
              priority
            />
          )}
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4">
          <nav className="flex-1 space-y-1">
            {navigation.map((item) => {
              const isActive = item.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center rounded-lg py-2 text-sm font-semibold leading-6 transition-all relative overflow-hidden",
                    isDesktopClosed ? "justify-center px-0 mx-2" : "gap-x-3 px-3",
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={isDesktopClosed ? item.name : undefined}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
                  )}
                  <item.icon
                    className={cn(
                      "h-5 w-5 shrink-0",
                      isActive ? "text-secondary-foreground" : "text-muted-foreground group-hover:text-foreground"
                    )}
                    aria-hidden="true"
                  />
                  <span className={cn("whitespace-nowrap transition-all duration-300", isDesktopClosed ? "lg:hidden" : "lg:block")}>
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-4">
            <Link
              href="/login"
              className={cn(
                "group flex items-center rounded-lg py-2 text-sm font-semibold leading-6 text-destructive hover:bg-destructive/10 transition-all",
                isDesktopClosed ? "justify-center px-0 mx-2" : "gap-x-3 px-3"
              )}
              title={isDesktopClosed ? "Logout" : undefined}
            >
              <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className={cn("whitespace-nowrap transition-all duration-300", isDesktopClosed ? "lg:hidden" : "lg:block")}>
                Logout
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
