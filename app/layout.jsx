import '../styles/globals.css'
import NavBar from '../components/NavBar'

export const metadata = {
  title: 'MatchAI Recruit',
  description: 'Plateforme de recrutement augmentée par IA'
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-800">
        <div className="min-h-screen">
          <NavBar />
          <main className="container mx-auto px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
