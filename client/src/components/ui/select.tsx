// import * as React from "react"
// import * as RadixSelect from "@radix-ui/react-select"
// import { Check, ChevronDown } from "lucide-react"
// import { cn } from "../../lib/utils"

// export const Select = RadixSelect.Root
// export const SelectGroup = RadixSelect.Group
// export const SelectValue = RadixSelect.Value

// export const SelectTrigger = React.forwardRef<
//   React.ElementRef<typeof RadixSelect.Trigger>,
//   React.ComponentPropsWithoutRef<typeof RadixSelect.Trigger>
// >(({ className, children, ...props }, ref) => (
//   <RadixSelect.Trigger
//     ref={ref}
//     className={cn(
//       "flex h-10 w-full items-center justify-between rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white shadow-sm focus:outline-none focus:ring-1 focus:ring-zinc-400",
//       className
//     )}
//     {...props}
//   >
//     {children}
//     <RadixSelect.Icon asChild>
//       <ChevronDown className="h-4 w-4 opacity-50" />
//     </RadixSelect.Icon>
//   </RadixSelect.Trigger>
// ))
// SelectTrigger.displayName = RadixSelect.Trigger.displayName

// export const SelectContent = React.forwardRef<
//   React.ElementRef<typeof RadixSelect.Content>,
//   React.ComponentPropsWithoutRef<typeof RadixSelect.Content>
// >(({ className, children, ...props }, ref) => (
//   <RadixSelect.Portal>
//     <RadixSelect.Content
//       ref={ref}
//       className={cn(
//         "z-50 min-w-[8rem] overflow-hidden rounded-md border border-zinc-700 bg-zinc-900 text-white shadow-md animate-in fade-in-80",
//         className
//       )}
//       {...props}
//     >
//       <RadixSelect.Viewport className="p-1">
//         {children}
//       </RadixSelect.Viewport>
//     </RadixSelect.Content>
//   </RadixSelect.Portal>
// ))
// SelectContent.displayName = RadixSelect.Content.displayName

// export const SelectItem = React.forwardRef<
//   React.ElementRef<typeof RadixSelect.Item>,
//   React.ComponentPropsWithoutRef<typeof RadixSelect.Item>
// >(({ className, children, ...props }, ref) => (
//   <RadixSelect.Item
//     ref={ref}
//     className={cn(
//       "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm text-white hover:bg-zinc-800 focus:bg-zinc-800 focus:outline-none",
//       className
//     )}
//     {...props}
//   >
//     <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
//       <RadixSelect.ItemIndicator>
//         <Check className="h-4 w-4" />
//       </RadixSelect.ItemIndicator>
//     </span>
//     <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
//   </RadixSelect.Item>
// ))
// SelectItem.displayName = RadixSelect.Item.displayName









import * as React from "react"
import * as RadixSelect from "@radix-ui/react-select"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "../../lib/utils"

// Root components
export const Select = RadixSelect.Root
export const SelectGroup = RadixSelect.Group
export const SelectValue = RadixSelect.Value
export const SelectLabel = RadixSelect.Label
export const SelectSeparator = RadixSelect.Separator

// Trigger
export const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof RadixSelect.Trigger>,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Trigger>
>(({ className, children, ...props }, ref) => (
  <RadixSelect.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-1 focus:ring-ring",
      className
    )}
    {...props}
  >
    {children}
    <RadixSelect.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </RadixSelect.Icon>
  </RadixSelect.Trigger>
))
SelectTrigger.displayName = RadixSelect.Trigger.displayName

// Content
export const SelectContent = React.forwardRef<
  React.ElementRef<typeof RadixSelect.Content>,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Content>
>(({ className, children, ...props }, ref) => (
  <RadixSelect.Portal>
    <RadixSelect.Content
      ref={ref}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-background text-foreground shadow-md animate-in fade-in-80",
        className
      )}
      {...props}
    >
      <RadixSelect.Viewport className="p-1">
        {children}
      </RadixSelect.Viewport>
    </RadixSelect.Content>
  </RadixSelect.Portal>
))
SelectContent.displayName = RadixSelect.Content.displayName

// Item
export const SelectItem = React.forwardRef<
  React.ElementRef<typeof RadixSelect.Item>,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Item>
>(({ className, children, ...props }, ref) => (
  <RadixSelect.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm text-foreground hover:bg-accent focus:bg-accent focus:outline-none",
      className
    )}
    {...props}
  >
    <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
      <RadixSelect.ItemIndicator>
        <Check className="h-4 w-4" />
      </RadixSelect.ItemIndicator>
    </span>
    <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
  </RadixSelect.Item>
))
SelectItem.displayName = RadixSelect.Item.displayName
