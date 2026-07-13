import './globals.css'

export const metadata = {
  title: 'Hello Next.js',
  description: 'A minimal Next.js + TypeScript app',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}