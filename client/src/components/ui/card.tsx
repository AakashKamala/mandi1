// import { cn } from "../../lib/utils";
// export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
//   return <div className={cn("rounded-2xl border border-zinc-800 bg-zinc-950 shadow p-6", className)} {...props} />;
// }




import { cn } from "../../lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-background shadow p-6 text-foreground",
        className
      )}
      {...props}
    />
  );
}
