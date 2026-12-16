# PARAL JUMA MASJID on Vercel
Upload the extracted source to a new private GitHub repository. Import that repository into Vercel with the Vite preset and the repository root as the root directory. Use Node 22.x. The build publishes dist.
  
In the project's production environment variables, enter DATABASE_URL and DATABASE_CA with the same values used for your imported PARAL Supabase project. Set CRON_SECRET to a new random secret of at least 32 characters. Keep all three out of GitHub. Deploy and sign in using the imported office credentials. Verify one household, four members and two payment records. The database import has already completed.

The reminder job runs once daily around 06:30 India time, subject to scheduler timing and plan limits. Programmes added after that run can miss the day's reminder. If switching permanently from Netlify, disable its scheduled job after verifying Vercel, and re-enable phone notifications on the new domain.
