import { ariza, type Env } from './ariza'

/** Cloudflare Workers: the pages are served as files, only /api comes here. */
export default {
  async fetch(request: Request, env: Env & { ASSETS: { fetch(r: Request): Promise<Response> } }): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/ariza' || pathname === '/api/ariza/') return ariza(request, env)
    if (pathname.startsWith('/api/')) return new Response(null, { status: 404 })
    return env.ASSETS.fetch(request)
  },
}
