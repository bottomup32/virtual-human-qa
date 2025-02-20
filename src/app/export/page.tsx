"use client";

import { Card } from "@/components/ui/card";

export default function ExportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Export</h1>
        <p className="text-muted-foreground mt-2">
          Export your Q&A pairs in various formats
        </p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Export Options</h2>
        <p className="text-muted-foreground">
          Coming soon: JSON export with customizable fields, format options, and batch export capabilities.
        </p>
      </Card>
    </div>
  );
} 