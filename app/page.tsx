import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center gap-6 py-20">

      {/* Photo de profil */}
      <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-indigo-100">
        <Image
          src="https://api.dicebear.com/7.x/adventurer/svg?seed=Mathis"
          alt="Photo de profil"
          fill
          className="object-cover"
        />
      </div>

      {/* Titre */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          Bonjour, je suis <span className="text-indigo-600">Mathis</span> 👋
        </h1>
        <p className="mt-3 text-lg text-gray-500 max-w-xl">
          Développeur web fullstack passionné par React, Next.js et les interfaces modernes.
        </p>
      </div>

      {/* Stack technique */}
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'].map(tech => (
          <span
            key={tech}
            className="px-3 py-1 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Boutons CTA */}
      <div className="flex gap-4 mt-4">
        <Link
          href="/projects"
          className="px-6 py-3 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
        >
          Voir mes projets
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 border border-gray-200 text-sm font-medium rounded-lg hover:bg-gray-100 transition"
        >
          Me contacter
        </Link>
      </div>
    </section>
  )
}
