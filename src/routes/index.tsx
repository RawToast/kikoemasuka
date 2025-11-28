import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState } from "react"

export const Route = createFileRoute("/")({ component: App })

function App() {
  const [webhook, setWebhook] = useState<{ timestamp: string; body: unknown }>({
    timestamp: "no webhooks received yet",
    body: "no webhooks received yet",
  })

  useEffect(() => {
    // Fetch the last webhook on mount
    const fetchLastWebhook = async () => {
      try {
        console.log("Fetching last webhook...")
        const response = await fetch("/webhooks")
        const data = await response.json()
        console.log("Received data:", data)
        setWebhook(data)
      } catch (error) {
        console.error("Error fetching webhook:", error)
      }
    }

    // Poll for updates every 2 seconds
    const interval = setInterval(async () => {
      await fetchLastWebhook()
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex">
      <div className="flex w-[50%] mx-auto text-white font-mono">
        <div className="w-full">
          <p className="text-left">
            <strong>Timestamp:</strong> {webhook.timestamp}
          </p>
          <p className="text-left">
            <strong>Body:</strong>
          </p>
          <div className="w-full">
            <pre className="text-white font-mono bg-gray-900 border border-green-700 p-4 rounded-md min-h-12 text-left text-xs overflow-x-auto whitespace-pre-wrap wrap-break-word">
              {JSON.stringify(webhook.body, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
