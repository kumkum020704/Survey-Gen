import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
// The single source of truth: the responses.csv that generate.py writes,
// one level up at the project root. The dashboard never keeps its own copy.
const ROOT_CSV = path.resolve(here, '..', 'responses.csv')

// Serve /responses.csv from the project root in dev, and copy it into dist on
// build — so the dashboard always reflects the latest `python generate.py` run
// with no manual copying.
function rootResponses() {
  return {
    name: 'root-responses-csv',
    configureServer(server: any) {
      server.middlewares.use('/responses.csv', (_req: any, res: any) => {
        try {
          const data = fs.readFileSync(ROOT_CSV)
          res.setHeader('Content-Type', 'text/csv; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store') // always fetch fresh
          res.end(data)
        } catch {
          res.statusCode = 404
          res.end('responses.csv not found at project root — run generate.py first')
        }
      })
    },
    closeBundle() {
      try {
        fs.copyFileSync(ROOT_CSV, path.resolve(here, 'dist', 'responses.csv'))
      } catch {
        /* root CSV missing at build time — dist will just lack the file */
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), rootResponses()],
})
