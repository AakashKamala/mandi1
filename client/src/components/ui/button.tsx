import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "default" | "outline" | "ghost";
};

export function Button({ className, asChild, variant="default", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring disabled:opacity-50 disabled:pointer-events-none shadow";
  const variants = {
    default: "bg-zinc-800 hover:bg-zinc-700 text-zinc-50",
    outline: "border border-zinc-700 hover:bg-zinc-900",
    ghost: "hover:bg-zinc-900"
  };
  return <Comp className={cn(base, variants[variant], className)} {...props} />;
}
