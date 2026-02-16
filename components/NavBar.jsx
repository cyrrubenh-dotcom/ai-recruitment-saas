'use client'

import Link from 'next/link'

export default function NavBar() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link className="text-lg font-bold text-primary" href="/">
            MatchAI
          </Link>
          <nav className="hidden items-center gap-4 text-sm text-gray-600 md:flex">
            <Link href="/">Dashboard</Link>
            <Link href="/offers">Offres</Link>
            <Link href="/candidates">Candidats</Link>
          </nav>
        </div>
        <Link className="text-sm text-gray-700" href="/login">
          Se connecter
        </Link>
      </div>
    </header>
  )
}
