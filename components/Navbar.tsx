'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',         label: 'Accueil'   },
  { href: '/about',    label: 'À propos'  },
  { href: '/projects', label: 'Projets'   },
  { href: '/contact',  label: 'Contact'   },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Nom */}
        <Link href="/" className="text-xl font-bold text-indigo-600">
          Mathis.dev
        </Link>

        {/* Liens de navigation */}
        <ul className="flex gap-6">
          {links.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-indigo-600'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}