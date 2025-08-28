import './globals.css'

export const metadata = {
  title: 'Boomtown FestAVL',
  description: 'Festival Schedule',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}