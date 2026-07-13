export default function Page() {
  // This runs on the server by default (App Router server component)
  const now = new Date().toLocaleString()

  return (
    <main style={{ display: 'grid', placeItems: 'center', height: '100vh', fontFamily: 'system-ui' }}>
      <h1>Hello, World! (Next.js + TypeScript + Vercel)</h1>
      <p>This page was rendered at {now}</p>
    </main>
  )
}