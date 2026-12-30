import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function InteractiveHoverButton({
  children,
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "group bg-background relative w-auto cursor-pointer overflow-hidden rounded-full border p-2 px-6 text-center font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="bg-primary h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-[100.8] group-focus-visible:scale-[100.8] motion-reduce:transition-none"
        />
        <span className="inline-block transition-[transform,opacity] duration-300 group-hover:translate-x-12 group-hover:opacity-0 group-focus-visible:translate-x-12 group-focus-visible:opacity-0 motion-reduce:transition-none">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="text-primary-foreground pointer-events-none absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-[transform,opacity] duration-300 group-hover:-translate-x-5 group-hover:opacity-100 group-focus-visible:-translate-x-5 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <span>{children}</span>
        <ArrowRight />
      </span>
    </button>
  )
}
