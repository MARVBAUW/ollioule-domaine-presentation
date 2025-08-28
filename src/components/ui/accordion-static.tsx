import * as React from "react"
import { cn } from "@/lib/utils"

// Composants d'accordéon statiques (toujours ouverts)
const AccordionStatic = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("space-y-6", className)}
    {...props}
  />
))
AccordionStatic.displayName = "AccordionStatic"

const AccordionItemStatic = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("", className)}
    {...props}
  />
))
AccordionItemStatic.displayName = "AccordionItemStatic"

const AccordionTriggerStatic = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-medium mb-4", className)}
    {...props}
  >
    {children}
  </div>
))
AccordionTriggerStatic.displayName = "AccordionTriggerStatic"

const AccordionContentStatic = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("", className)}
    {...props}
  >
    {children}
  </div>
))
AccordionContentStatic.displayName = "AccordionContentStatic"

export { AccordionStatic, AccordionItemStatic, AccordionTriggerStatic, AccordionContentStatic }