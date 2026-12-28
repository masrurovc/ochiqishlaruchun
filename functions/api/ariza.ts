import { ariza, type Env } from '../../worker/ariza'

/** Cloudflare Pages: the same request, by its own rules for functions. */
export const onRequest = ({ request, env }: { request: Request; env: Env }) => ariza(request, env)
