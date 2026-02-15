export const metadata = {
  title: 'Hyperdrive Test - Next.js',
  description: 'Next.js hello world for Hyperdrive testing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
