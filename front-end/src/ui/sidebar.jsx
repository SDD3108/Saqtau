import { cn } from "@/src/utils/cn";

// Persistent desktop sidebar and visible mobile navigation, without a drawer.
export function SidebarProvider({ children, className, ...props }) {
  return (
    <div
      data-slot="sidebar-wrapper"
      className={cn("flex min-h-dvh bg-muted/60", className)}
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
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:inset-y-0 md:left-0 md:right-auto md:flex md:w-60 md:flex-col md:border-r md:border-t-0 md:p-5 [&>[data-brand]]:hidden md:[&>[data-brand]]:inline-flex md:[&>[data-brand]]:py-4",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
}
export function SidebarContent({ children, className, ...props }) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "flex-1 [&>nav]:flex [&>nav]:justify-around [&>nav]:gap-1 md:[&>nav]:grid md:[&>nav]:justify-normal md:[&>nav]:gap-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
export function SidebarFooter({ children, className, ...props }) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "hidden gap-4 pt-6 text-sm text-muted-foreground md:grid",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
export function SidebarInset({ children, className, ...props }) {
  return (
    <div
      data-slot="sidebar-inset"
      className={cn("min-w-0 flex-1 md:ml-60", className)}
      {...props}
    >
      {children}
    </div>
  );
}
