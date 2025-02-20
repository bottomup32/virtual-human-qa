'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { CheckCircle, XCircle, AlertTriangle, RotateCcw } from 'lucide-react'

export default function EvaluationPage() {
  const [selectedQA, setSelectedQA] = useState<string | null>(null)

  // Dummy evaluation data
  const evaluationData = [
    {
      id: '1',
      question: 'What is the return policy for damaged items?',
      answer: 'Damaged items can be returned within 30 days of purchase with original packaging. We provide a full refund or replacement based on availability.',
      automaticEval: {
        accuracy: 0.95,
        completeness: 0.88,
        relevance: 0.92,
        feedback: 'High-quality response with clear policy details',
      },
      manualEval: {
        score: 'excellent',
        feedback: 'Perfect response, covers all necessary information',
        reviewer: 'John Doe',
      },
      status: 'approved',
    },
    {
      id: '2',
      question: 'How do I track my international shipment?',
      answer: 'You can track international shipments by logging into your account and visiting the order tracking page. Enter your tracking number to see real-time updates.',
      automaticEval: {
        accuracy: 0.89,
        completeness: 0.85,
        relevance: 0.90,
        feedback: 'Good response but could include more details about tracking methods',
      },
      manualEval: {
        score: 'needs_improvement',
        feedback: 'Should mention alternative tracking methods and expected delivery times',
        reviewer: 'Jane Smith',
      },
      status: 'reviewing',
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.9) return 'bg-green-500'
    if (score >= 0.7) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Q&A Evaluation</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Q&A Pairs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {evaluationData.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedQA === item.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedQA(item.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium truncate">
                      {item.question.substring(0, 50)}...
                    </span>
                    {getStatusIcon(item.status)}
                  </div>
                  <div className="text-sm text-gray-500">
                    ID: {item.id} • Reviewed by: {item.manualEval.reviewer}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Evaluation Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedQA ? (
              <Tabs defaultValue="automatic">
                <TabsList className="mb-4">
                  <TabsTrigger value="automatic">Automatic Evaluation</TabsTrigger>
                  <TabsTrigger value="manual">Manual Review</TabsTrigger>
                </TabsList>

                <TabsContent value="automatic">
                  <div className="space-y-6">
                    <div>
                      <Label className="text-lg font-semibold">Metrics</Label>
                      <div className="grid grid-cols-3 gap-4 mt-2">
                        <div>
                          <Label>Accuracy</Label>
                          <Progress
                            value={evaluationData[0].automaticEval.accuracy * 100}
                            className={`mt-2 ${getScoreColor(
                              evaluationData[0].automaticEval.accuracy
                            )}`}
                          />
                        </div>
                        <div>
                          <Label>Completeness</Label>
                          <Progress
                            value={evaluationData[0].automaticEval.completeness * 100}
                            className={`mt-2 ${getScoreColor(
                              evaluationData[0].automaticEval.completeness
                            )}`}
                          />
                        </div>
                        <div>
                          <Label>Relevance</Label>
                          <Progress
                            value={evaluationData[0].automaticEval.relevance * 100}
                            className={`mt-2 ${getScoreColor(
                              evaluationData[0].automaticEval.relevance
                            )}`}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-lg font-semibold">AI Feedback</Label>
                      <p className="mt-2 text-gray-700">
                        {evaluationData[0].automaticEval.feedback}
                      </p>
                    </div>

                    <Button>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Re-run Evaluation
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="manual">
                  <div className="space-y-6">
                    <div>
                      <Label>Evaluation Score</Label>
                      <Select defaultValue={evaluationData[0].manualEval.score}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="excellent">Excellent</SelectItem>
                          <SelectItem value="acceptable">Acceptable</SelectItem>
                          <SelectItem value="needs_improvement">
                            Needs Improvement
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Reviewer Feedback</Label>
                      <Textarea
                        className="mt-2"
                        placeholder="Enter your feedback..."
                        defaultValue={evaluationData[0].manualEval.feedback}
                      />
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1" variant="default">
                        Approve
                      </Button>
                      <Button className="flex-1" variant="destructive">
                        Reject
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-12 text-gray-500">
                Select a Q&A pair to view evaluation details
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 