import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold py-4">About</h1>
        <h2 className="text-xl font-bold py-2">2026-01-16</h2>
        <p>I deployed this app to Cloudflare Workers to get my feet wet with the Cloudflare platform and coding with React.
          The <a className="text-cyan-400 hover:text-cyan-300" href="https://developers.cloudflare.com/workers/platform/pricing/">free tier pricing</a> is very generous - 100k requests per day is more than enough to host a sketchpad app.
          Also, building locally and deploying to Cloudflare Workers is super fast and easy with the <code>wrangler</code> CLI.
        </p>
      </div>
    </div>
  )
}
