
// Rendu côté serveur (SSR) — pas de 'use client'
// Next.js rend cette page sur le serveur à chaque requête

export default function About() {
  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">À propos</h1>
      <p className="text-gray-400 text-sm mb-8">Qui suis-je ?</p>

      <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
        <p>
          Je suis un développeur web passionné, actuellement en formation chez
          <strong className="text-gray-900"> GoMyCode</strong>. J'aime créer des
          interfaces modernes, apprendre de nouvelles technologies et résoudre des
          problèmes complexes.
        </p>
        <p>
          Mon parcours m'a amené à maîtriser React, Next.js, TypeScript, ainsi que
          des outils backend comme Node.js et Express. Je suis également à l'aise
          avec les bases de données MongoDB et SQL.
        </p>
      </div>

      {/* Compétences */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Compétences</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { cat: 'Frontend',  skills: 'React, Next.js, TypeScript, Tailwind' },
            { cat: 'Backend',   skills: 'Node.js, Express, REST API'           },
            { cat: 'Base de données', skills: 'MongoDB, SQLite, MySQL'         },
            { cat: 'Outils',    skills: 'Git, GitHub, Vite, Redux'             },
          ].map(item => (
            <div key={item.cat} className="bg-white border border-gray-100 rounded-xl p-4">
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">
                {item.cat}
              </p>
              <p className="text-sm text-gray-600">{item.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}