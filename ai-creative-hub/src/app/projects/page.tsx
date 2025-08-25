import type { NextPage } from 'next';
import Link from 'next/link';

// Placeholder for an Icon component
const Icon = ({ name }: { name: string }) => {
  // In a real app, this would return an SVG icon
  if (name === 'video') return <span className="text-xl">📹</span>;
  if (name === 'text') return <span className="text-xl">📄</span>;
  if (name === 'analytics') return <span className="text-xl">📊</span>;
  return <span className="text-xl">📁</span>;
};

const ProjectCard = ({ name, type, modified }: { name: string; type: string; modified: string }) => (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition-shadow cursor-pointer">
        <div>
            <Icon name={type} />
            <h4 className="mt-2 font-semibold text-gray-800">{name}</h4>
        </div>
        <p className="text-sm text-gray-500 mt-3">Modifié {modified}</p>
    </div>
);


const ProjectsPage: NextPage = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar for Filters */}
      <aside className="w-64 bg-white p-6 border-r border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Filtres</h2>
        <div className="space-y-6">
            <div>
                <label htmlFor="search" className="text-sm font-medium text-gray-700">Rechercher</label>
                <input type="text" id="search" placeholder="Nom du projet..." className="mt-1 block w-full px-3 py-2 text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
                <h3 className="text-sm font-medium text-gray-700">Type de contenu</h3>
                <div className="mt-2 space-y-2">
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Tous</a>
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Vidéo</a>
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Texte</a>
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Analyse</a>
                </div>
            </div>
             <div>
                <h3 className="text-sm font-medium text-gray-700">Dossiers</h3>
                 <div className="mt-2 space-y-2">
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Campagnes Marketing</a>
                    <a href="#" className="block text-gray-600 hover:text-gray-900">Rapports Mensuels</a>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Projets</h1>
             <Link href="/projects/new" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Nouveau Projet
            </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <ProjectCard name="Campagne Vidéo - Été 2024" type="video" modified="il y a 2h" />
            <ProjectCard name="Articles de Blog - SEO" type="text" modified="hier" />
            <ProjectCard name="Analyse de performance T2" type="analytics" modified="le 20/08" />
            <ProjectCard name="Script Publicitaire - Produit X" type="text" modified="le 18/08" />
            <ProjectCard name="Reels Instagram" type="video" modified="le 15/08" />
        </div>
      </main>

      {/* Floating Action Button for mobile - This is a simple version. */}
       <Link href="/projects/new" className="md:hidden fixed bottom-6 right-6 bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </Link>
    </div>
  );
};

export default ProjectsPage;
