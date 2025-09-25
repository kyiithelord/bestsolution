import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

type TabsContextValue = {
  registerTrigger: (value: string, el: HTMLElement | null) => void
  activeValue?: string
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

const Tabs = ({
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>) => {
  const [internalValue, setInternalValue] = React.useState<string | undefined>(
    (value as string | undefined) ?? (defaultValue as string | undefined)
  )

  React.useEffect(() => {
    if (value !== undefined) setInternalValue(value as string)
  }, [value])

  const registerTrigger = React.useCallback<
    TabsContextValue["registerTrigger"]
  >(() => {
    // No-op here; TabsList owns the highlight measurement logic via data attributes
    return
  }, [])

  return (
    <TabsContext.Provider value={{ registerTrigger, activeValue: internalValue }}>
      <TabsPrimitive.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={(v) => {
          setInternalValue(v)
          onValueChange?.(v)
        }}
        {...props}
      >
        {children}
      </TabsPrimitive.Root>
    </TabsContext.Provider>
  )
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const localRef = React.useRef<HTMLDivElement | null>(null)

  // Merge forwarded ref with local ref
  const setRefs = (node: HTMLDivElement | null) => {
    if (typeof ref === "function") ref(node)
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
    localRef.current = node
  }

  const positionHighlightToActive = React.useCallback(() => {
    const parent = localRef.current
    if (!parent) return
    const active = parent.querySelector('[data-state="active"]') as HTMLElement | null
    if (!active) return
    const rect = active.getBoundingClientRect()
    const parentRect = parent.getBoundingClientRect()
    parent.style.setProperty(
      "--tabs-highlight-translate",
      `translateX(${rect.left - parentRect.left}px)`
    )
    parent.style.setProperty("--tabs-highlight-width", `${rect.width}px`)
  }, [])

  React.useLayoutEffect(() => {
    positionHighlightToActive()
    const ro = new ResizeObserver(() => positionHighlightToActive())
    const parent = localRef.current
    if (parent) {
      // Observe size changes of triggers to keep highlight aligned
      parent.querySelectorAll('[role="tab"]').forEach((el) => ro.observe(el))
    }
    return () => ro.disconnect()
  }, [positionHighlightToActive])

  React.useEffect(() => {
    // Reposition on any tab change (captures keyboard navigation as well)
    const parent = localRef.current
    if (!parent) return
    const handler = (e: Event) => {
      if ((e.target as HTMLElement)?.getAttribute?.('role') === 'tab') {
        requestAnimationFrame(positionHighlightToActive)
      }
    }
    parent.addEventListener('click', handler, true)
    parent.addEventListener('keydown', handler, true)
    return () => {
      parent.removeEventListener('click', handler, true)
      parent.removeEventListener('keydown', handler, true)
    }
  }, [positionHighlightToActive])

  return (
    <TabsPrimitive.List
      ref={setRefs}
      className={cn(
        "relative inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground gap-1",
        className
      )}
      {...props}
    >
      {/* Highlight pill */}
      <span
        aria-hidden
        className={
          "pointer-events-none absolute top-1 bottom-1 left-1 rounded-md bg-primary/10 border border-primary/20 shadow-sm transition-all duration-300 data-[sliding]:duration-500 motion-reduce:transition-none"
        }
        style={{
          translate: "var(--tabs-highlight-translate, 0)",
          width: "var(--tabs-highlight-width, 0px)",
        } as React.CSSProperties}
      />
      {props.children}
    </TabsPrimitive.List>
  )
})
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "group relative inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ring-offset-background transition-all duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      "hover:text-foreground scale-[0.98] hover:scale-100",
      "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm data-[state=active]:scale-100",
      // animated underline indicator
      "after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 motion-reduce:after:transition-none",
      "group-hover:after:w-full group-hover:after:left-0 data-[state=active]:after:w-full data-[state=active]:after:left-0",
      className
    )}
    // Expose size/position to parent via CSS variables when active
    onFocus={(e) => {
      const el = e.currentTarget
      const parent = el.parentElement as HTMLElement | null
      if (!parent) return
      const rect = el.getBoundingClientRect()
      const parentRect = parent.getBoundingClientRect()
      parent.style.setProperty(
        "--tabs-highlight-translate",
        `translateX(${rect.left - parentRect.left}px)`
      )
      parent.style.setProperty("--tabs-highlight-width", `${rect.width}px`)
      parent.setAttribute("data-sliding", "")
      requestAnimationFrame(() => parent.removeAttribute("data-sliding"))
    }}
    onMouseEnter={(e) => {
      // Optional: preview hover position by lightly moving the pill; comment out if undesirable
    }}
    onPointerDown={(e) => {
      const el = e.currentTarget
      const parent = el.parentElement as HTMLElement | null
      if (!parent) return
      const rect = el.getBoundingClientRect()
      const parentRect = parent.getBoundingClientRect()
      parent.style.setProperty(
        "--tabs-highlight-translate",
        `translateX(${rect.left - parentRect.left}px)`
      )
      parent.style.setProperty("--tabs-highlight-width", `${rect.width}px`)
      parent.setAttribute("data-sliding", "")
      requestAnimationFrame(() => parent.removeAttribute("data-sliding"))
    }}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      // animated content transitions
      "transition-all motion-reduce:transition-none data-[state=active]:animate-in data-[state=active]:fade-in-50 data-[state=active]:slide-in-from-top-2",
      "data-[state=inactive]:animate-out data-[state=inactive]:fade-out-0 data-[state=inactive]:slide-out-to-bottom-2 motion-reduce:data-[state=inactive]:animate-none motion-reduce:data-[state=active]:animate-none",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
