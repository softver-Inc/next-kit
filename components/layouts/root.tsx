"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/blocks/app-sidebar";
import { SiteHeader } from "@/components/blocks/site-header";
import { PropsWithChildren } from "react";

export function RootLayout({ children }: PropsWithChildren) {
  const queryClient = new QueryClient();

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
