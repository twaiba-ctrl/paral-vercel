import '../cloud/client.js'
import {createApp} from '../server/app.js'

export default async function handler(req,res) {
  const url = new URL(req.url, 'http://localhost')
  const route = url.searchParams.get('__paral_path') ?? url.pathname.slice(5)
  url.searchParams.delete('__paral_path')
  res.setHeader('Cache-Control','private, no-store')
  const scheduled = route === 'programme-reminders'
  if (scheduled && (!process.env.CRON_SECRET || req.headers.authorization !== 'Bearer ' + process.env.CRON_SECRET)) {
    res.statusCode = 401
    return res.end()
  }
  if (!process.env.DATABASE_URL) {
    res.statusCode = 503
    return res.end('Database connection is not configured.')
  }
  process.env.COOKIE_SECURE = 'true'
  const app = await createApp(undefined, undefined, process.env.DATABASE_URL, true)
  try {
    if (scheduled) {
      await app.sendReminders()
      res.statusCode = 204
      return res.end()
    }
    req.url = '/api/' + route + url.search
    await new Promise((resolve,reject)=>{
      res.once('finish',resolve)
      res.once('close',resolve)
      res.once('error',reject)
      app.app(req,res)
    })
  } finally {app.close()}
}
