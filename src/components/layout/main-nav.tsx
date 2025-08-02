"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, BookOpen, FileQuestion, FileText, LayoutDashboard, Mic, ClipboardList, Code, GraduationCap } from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/interviews", label: "Interviews", icon: Mic },
  { href: "/quizzes", label: "Quizzes", icon: FileQuestion },
  { href: "/study-plan", label: "Study Plan", icon: ClipboardList },
  { href: "/resume", label: "Resume", icon: FileText },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/coding-practice", label: "Coding Practice", icon: Code },
  { href: "/ai-tutor", label: "AI Tutor", icon: GraduationCap },
  { href: "/ai-bot", label: "AI Bot", icon: Bot },
];

export function MainNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex-row items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m12 18.5-3-1.5v-5l3 1.5 3-1.5v5Z"/><path d="m21 10-9-4.5L3 10l9 4.5Z"/><path d="M3 10v8l9 4.5 9-4.5v-8"/></svg>
            </div>
            <h1 className="text-xl font-semibold font-headline tracking-tighter">EduPilot AI</h1>
          </Link>
          <SidebarTrigger className="hidden md:flex" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)}
                  tooltip={{children: item.label, side: "right", align: "center"}}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:justify-end md:px-6">
          <SidebarTrigger className="flex md:hidden" />
          {/* User profile button can be added here */}
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
