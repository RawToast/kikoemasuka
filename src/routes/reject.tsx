import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/reject")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json()
        console.log("Message received:", body)


        return new Response(JSON.stringify({ message: `Rejected` }), { status: 400 })
      }
    },
  }
})
