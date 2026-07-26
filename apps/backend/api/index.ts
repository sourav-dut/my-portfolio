import { handle } from 'hono/vercel'
import app from '../src/app' // This imports your existing routes!

// Wrap your app with Vercel's handlers
export const GET = handle(app)
export const POST = handle(app)
export const PATCH = handle(app)
export const PUT = handle(app)
export const OPTIONS = handle(app)