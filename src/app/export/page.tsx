"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ExportPage() {
  return (
    <div className="container mx-auto py-8 space-y-8 max-w-5xl">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Export Q&A Data</h1>
        <p className="text-muted-foreground">
          Export your validated Q&A pairs in various formats
        </p>
      </div>

      {/* Format Selection Card */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Export Format</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="sql">SQL</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Choose your preferred export format</p>
          </div>
        </div>
      </Card>

      {/* Preview Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Data Preview</h2>
          <Badge variant="outline">50 Q&A Pairs</Badge>
        </div>
        
        <Tabs defaultValue="table" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="table">Table View</TabsTrigger>
            <TabsTrigger value="json">JSON View</TabsTrigger>
          </TabsList>
          <TabsContent value="table" className="border rounded-lg p-4">
            <div className="text-sm text-muted-foreground text-center py-8">
              Preview will be displayed here
            </div>
          </TabsContent>
          <TabsContent value="json" className="border rounded-lg p-4">
            <div className="text-sm text-muted-foreground text-center py-8">
              JSON preview will be displayed here
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Export Options Card */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Export Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Data Range</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Data</SelectItem>
                <SelectItem value="selected">Selected Only</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Include Fields</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select fields" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fields</SelectItem>
                <SelectItem value="basic">Basic Info Only</SelectItem>
                <SelectItem value="custom">Custom Fields</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <Button variant="outline">Preview Changes</Button>
        <Button>Export Data</Button>
      </div>
    </div>
  );
}