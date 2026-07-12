"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboardIcon,
  UsersIcon,
  BriefcaseIcon,
  GlobeIcon,
  ChartBarIcon,
  BotIcon,
} from "lucide-react"

const data = {
  user: {
    name: "Super Admin",
    email: "bactix.dev@gmail.com",
    avatar: "/avatars/admin.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Users",
      url: "#",
      icon: <UsersIcon />,
      isActive: true,
      items: [
        {
          title: "Regular Users",
          url: "/users/regular",
        },
        {
          title: "Institution Users",
          url: "/users/institutions",
        },
      ],
    },
    {
      title: "Jobs",
      url: "#",
      icon: <BriefcaseIcon />,
      isActive: true,
      items: [
        {
          title: "Scraped Jobs",
          url: "/jobs/scraped",
        },
        {
          title: "Platform Jobs",
          url: "/jobs/platform",
        },
      ],
    },
    {
      title: "Analytics",
      url: "#",
      icon: <ChartBarIcon />,
      items: [
        {
          title: "Overview",
          url: "#",
        },
        {
          title: "Source Performance",
          url: "#",
        },
        {
          title: "Trends",
          url: "#",
        },
      ],
    },
    {
      title: "Sources",
      url: "#",
      icon: <GlobeIcon />,
      items: [
        {
          title: "Platforms",
          url: "/sources/platforms",
        },
      ],
    },
  ],
}
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <BotIcon className="size-5!" />
              <span className="text-base font-semibold">Job Scraper Admin</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
