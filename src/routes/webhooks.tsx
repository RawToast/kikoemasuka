import { createFileRoute } from '@tanstack/react-router'

// In-memory store for the last webhook (only works in single-instance deployment)
// eslint-disable-next-line jest/require-hook
let lastWebhook: { timestamp: string; body: unknown } = { timestamp: 'no webhooks received yet', body: 'no webhooks received yet' }


export const Route = createFileRoute('/webhooks')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json()
        console.log("Message received:", body)
        
        // Store the webhook
        lastWebhook = {
          timestamp: new Date().toISOString(),
          body: body,
        }
        
        return new Response(JSON.stringify({ message: `Accepted` }))
      },
      GET: () => {
        console.log('GET request, returning:', lastWebhook)
        return new Response(
          JSON.stringify(lastWebhook),
          { headers: { 'Content-Type': 'application/json' } }
        )
      },
    },
  },
})
