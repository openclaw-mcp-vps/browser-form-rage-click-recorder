import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RageForm — Record User Frustration on Broken Forms',
  description: 'Detect rage clicks on form fields and record user sessions to identify UX problems. Built for product teams at SaaS companies with conversion-critical forms.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bcc9f2b9-f769-4e7a-9d24-00ea45485a95"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
