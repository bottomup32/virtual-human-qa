"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, Square, Play, Volume2 } from "lucide-react"

export default function VoicePlayground() {
  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [response, setResponse] = useState<string>("")

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" })
        setAudioBlob(blob)
        // TODO: Implement speech-to-text and Q&A query here
        setResponse("This is a sample response that would be generated from the voice input.")
      }

      recorder.start()
      setMediaRecorder(recorder)
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing microphone:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop()
      setIsRecording(false)
      mediaRecorder.stream.getTracks().forEach(track => track.stop())
    }
  }

  const playResponse = () => {
    if (response) {
      // TODO: Implement text-to-speech here
      const utterance = new SpeechSynthesisUtterance(response)
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-xl font-semibold">Voice Input</h2>
          <div className="flex gap-4">
            {!isRecording ? (
              <Button
                onClick={startRecording}
                className="bg-red-500 hover:bg-red-600"
              >
                <Mic className="w-6 h-6" />
                <span className="ml-2">Start Recording</span>
              </Button>
            ) : (
              <Button
                onClick={stopRecording}
                variant="destructive"
              >
                <Square className="w-6 h-6" />
                <span className="ml-2">Stop Recording</span>
              </Button>
            )}
          </div>
        </div>

        {audioBlob && (
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-lg font-medium">Recording Preview</h3>
            <audio controls src={URL.createObjectURL(audioBlob)} />
          </div>
        )}

        {response && (
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-lg font-medium">System Response</h3>
            <p className="text-center">{response}</p>
            <Button onClick={playResponse}>
              <Volume2 className="w-4 h-4 mr-2" />
              Play Response
            </Button>
          </div>
        )}
      </div>
    </Card>
  )
} 