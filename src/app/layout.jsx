
import './globals.css'
import Providers from './provider'
import ScriptsProvider from '../components/ScriptsProvider'

export const metadata = {
  title: "THALIAKO",
  description: "Site officiel",
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        {/* <ScriptsProvider /> */}
      </body>
    </html>
  )
}
