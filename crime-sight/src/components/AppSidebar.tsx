import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Map, 
  BarChart3, 
  FileText, 
  Settings, 
  Shield,
  AlertTriangle,
  Users
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useAuth } from '@/components/AuthProvider';

const navigationItems = [
  { title: 'Dashboard', url: '/dashboard', icon: Home, roles: ['admin', 'police'] },
  { title: 'Crime Map', url: '/map', icon: Map, roles: ['admin', 'police'] },
  { title: 'Analytics', url: '/analytics', icon: BarChart3, roles: ['admin', 'police'] },
  { title: 'Case Management', url: '/cases', icon: FileText, roles: ['admin', 'police'] },
  { title: 'Alerts', url: '/alerts', icon: AlertTriangle, roles: ['admin', 'police'] },
  { title: 'User Management', url: '/users', icon: Users, roles: ['admin'] },
  { title: 'System Settings', url: '/settings', icon: Settings, roles: ['admin'] },
];

export function AppSidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const currentPath = location.pathname;

  const filteredItems = navigationItems.filter(item => 
    item.roles.includes(user?.role || 'police')
  );

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar variant="sidebar" className="border-r border-sidebar-border">
      <SidebarContent className="bg-sidebar border-r border-sidebar-border">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-sidebar-foreground">CrimePred</h2>
              <p className="text-xs text-sidebar-foreground/70">Law Enforcement</p>
            </div>
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={({ isActive: navIsActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          navIsActive || isActive(item.url)
                            ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                        }`
                      }
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}