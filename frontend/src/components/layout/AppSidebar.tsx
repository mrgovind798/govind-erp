"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  Package,
  Factory,
  ClipboardCheck,
  IndianRupee,
  Users,
  FileBarChart2,
  Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Masters", icon: Boxes, href: "/masters" },
  { name: "Purchase", icon: ShoppingCart, href: "/purchase" },
  { name: "Inventory", icon: Package, href: "/inventory" },
  { name: "Production", icon: Factory, href: "/production" },
  { name: "Quality", icon: ClipboardCheck, href: "/quality" },
  { name: "Finance", icon: IndianRupee, href: "/finance" },
  { name: "HR", icon: Users, href: "/hr" },
  { name: "Reports", icon: FileBarChart2, href: "/reports" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function AppSidebar() {
  return (
    <aside className="w-72 h-screen bg-slate-900 text-white shadow-xl">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        Govind ERP
      </div>

      <nav className="mt-5 flex flex-col gap-2 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-blue-600"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}