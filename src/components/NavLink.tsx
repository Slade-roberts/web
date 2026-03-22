import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

interface NavLinkProps {
  to: string
  children: React.ReactNode
  className?: string
}

export function NavLink({ to, children, className }: NavLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        className
      )}
    >
      {children}
    </Link>
  )
}
