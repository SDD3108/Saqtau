import { cn } from "@/src/utils/cn";
export function Table({ className, ...props }) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-left text-sm [&_tbody_tr]:border-b [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-muted/60 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_td]:align-middle [&_td>small]:mt-1 [&_td>small]:block [&_td>small]:text-sm [&_td>small]:text-muted-foreground",
          className,
        )}
        {...props}
      />
    </div>
  );
}
export function TableHeader(props) {
  return (
    <thead
      data-slot="table-header"
      className="border-b bg-muted/70"
      {...props}
    />
  );
}
export function TableBody(props) {
  return <tbody data-slot="table-body" {...props} />;
}
export function TableRow({ className, ...props }) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b", className)}
      {...props}
    />
  );
}
export function TableHead({ className, ...props }) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-12 whitespace-nowrap px-5 text-left font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
export function TableCell({ className, ...props }) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-5 py-4 align-middle", className)}
      {...props}
    />
  );
}
