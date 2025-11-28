import { createFileRoute } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"

export const Route = createFileRoute("/")({ component: App })

function App() {
  const { data: webhook } = useQuery({
    queryKey: ["lastWebhook"],
    queryFn: async () => {
      console.log("Fetching last webhook...")
      const response = await fetch("/webhooks")
      const data = await response.json()
      console.log("Received data:", data)
      return data
    },
    initialData: {
      timestamp: "no webhooks received yet",
      body: "no webhooks received yet",
    },
    refetchInterval: 2000, // Refetch every 2 seconds
    staleTime: 0, // Data is immediately stale, so it will refetch on every interval
  })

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
