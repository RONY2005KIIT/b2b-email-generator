import './globals.css'

export const metadata = {
  title: 'B2B Email Generator | Premium AI Outreach',
  description: 'Generate customized, high-converting B2B outreach emails using AI. Analyze prospects instantly.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-gradient"></div>
        {children}
      </body>
    </html>
  )
}
