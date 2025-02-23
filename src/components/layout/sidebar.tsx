'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { FileText, MessageSquare, BarChart, Download, PlayCircle } from "lucide-react"

const navigation = [
  {
    name: "Text Preprocessing",
    href: "/preprocessing",
    icon: FileText
  },
  {
    name: "QA Generation",
    href: "/qa-generation",
    icon: MessageSquare
  },
  {
    name: "Evaluation",
    href: "/evaluation",
    icon: BarChart
  },
  {
    name: "Export",
    href: "/export",
    icon: Download
  },
  {
    name: "Playground",
    href: "/playground",
    icon: PlayCircle
  }
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col w-64 border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex flex-col flex-1 gap-2 p-4">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent",
                pathname === item.href ? "bg-accent" : "transparent"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
} 