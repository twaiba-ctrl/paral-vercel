// Apply the saved theme before the first frame, including the loading screen.
let initialTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
try {
  const saved = localStorage.getItem('pjm.theme')
  if (saved === 'dark' || saved === 'light') initialTheme = saved
} catch {}
document.documentElement.dataset.theme = initialTheme
