// Composable sidebar following shadcn/ui's Sidebar layout pattern.
// Mobile navigation is always visible; no drawer or hamburger trigger.
import { cn } from "@/src/doctor/utils/cn";
export function SidebarProvider({ children, className, ...props }) {
  return (
    <div
      data-slot="sidebar-wrapper"
      className={cn("workspace", className)}
      {...props}
    >
      {children}
    </div>
  );
}
export function Sidebar({ children, className, ...props }) {
  return (
    <aside
      data-slot="sidebar"
      className={cn("workspace-sidebar", className)}
      {...props}
    >
      {children}
    </aside>
  );
}
export function SidebarContent({ children }) {
  return (
    <div data-slot="sidebar-content" className="sidebar-content">
      {children}
    </div>
  );
}
export function SidebarFooter({ children }) {
  return (
    <div data-slot="sidebar-footer" className="sidebar-footer">
      {children}
    </div>
  );
}
export function SidebarInset({ children }) {
  return (
    <div data-slot="sidebar-inset" className="workspace-main">
      {children}
    </div>
  );
}
