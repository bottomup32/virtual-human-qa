"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Upload,
  Settings,
  MessageSquare,
  ClipboardCheck,
  FileJson,
} from "lucide-react";

const routes = [
  {
    href: "/upload",
    label: "Upload Data",
    icon: Upload,
  },
  {
    href: "/preprocess",
    label: "Preprocessing",
    icon: Settings,
  },
  {
    href: "/generate",
    label: "QA Generation",
    icon: MessageSquare,
  },
  {
    href: "/evaluate",
    label: "Evaluation",
    icon: ClipboardCheck,
  },
  {
    href: "/export",
    label: "Export",
    icon: FileJson,
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col space-y-2">
      {routes.map((route) => {
        const isActive = pathname === route.href;
        const Icon = route.icon;
        
        return (
          <Button
            key={route.href}
            variant={isActive ? "secondary" : "ghost"}
            className="justify-start"
            asChild
          >
            <Link href={route.href}>
              <Icon className="mr-2 h-4 w-4" />
              {route.label}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
} 