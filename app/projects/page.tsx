import Image from 'next/image'
import Link from 'next/link'

// Données des projets (tu peux les remplacer par les tiens)
const projects = [
  {
    id: 1,
    title: 'Todo List Redux',
    description: 'Application de gestion de tâches avec React et Redux Toolkit.',
    tags: ['React', 'Redux', 'CSS'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80',
    github: 'https://github.com',
  },
  {
    id: 2,
    title: 'User List App',
    description: 'Liste d\'utilisateurs récupérés via l\'API JSONPlaceholder avec Axios.',
    tags: ['React', 'Axios', 'useEffect'],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
    github: 'https://github.com',
  },
  {
    id: 3,
    title: 'Portfolio Next.js',
    description: 'Ce portfolio — construit avec Next.js, TypeScript et Tailwind CSS.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
    github: 'https://github.com',
  },
]

export default function Projects() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-2">Projets</h1>
      <p className="text-gray-400 text-sm mb-8">Ce sur quoi j'ai travaillé</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition"
          >
            {/* Image du projet */}
            <div className="relative h-40 w-full">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Contenu */}
            <div className="p-5">
              <h2 className="font-semibold text-gray-900 mb-1">{project.title}</h2>
              <p className="text-sm text-gray-500 mb-3">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={project.github}
                target="_blank"
                className="text-sm text-indigo-600 font-medium hover:underline"
              >
                Voir sur GitHub →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}