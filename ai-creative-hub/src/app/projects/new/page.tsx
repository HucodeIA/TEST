import type { NextPage } from 'next';
import Link from 'next/link';

const NewProjectPage: NextPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-2xl p-8">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Créer un nouveau projet</h1>
            <p className="mt-2 text-sm text-gray-600">Organisez votre travail en créant un projet pour vos contenus.</p>
        </div>

        <form className="mt-10 space-y-8 bg-white p-8 rounded-lg shadow-md">
          <div>
            <label htmlFor="project-name" className="block text-sm font-medium text-gray-700">
              Nom du Projet
            </label>
            <div className="mt-1">
              <input
                type="text"
                name="project-name"
                id="project-name"
                required
                className="block w-full px-3 py-2 text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Ex: Ma nouvelle campagne marketing"
              />
            </div>
          </div>

          <div>
            <label htmlFor="project-description" className="block text-sm font-medium text-gray-700">
              Description (optionnel)
            </label>
            <div className="mt-1">
              <textarea
                id="project-description"
                name="project-description"
                rows={3}
                className="block w-full px-3 py-2 text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Une brève description de ce projet."
              />
            </div>
          </div>

           <div>
                <label className="block text-sm font-medium text-gray-700">Type de Projet (optionnel)</label>
                <fieldset className="mt-2">
                    <legend className="sr-only">Notification method</legend>
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-4">
                        <div className="flex items-center">
                            <input id="type-video" name="project-type" type="radio" className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"/>
                            <label htmlFor="type-video" className="ml-3 block text-sm font-medium text-gray-700">Campagne Vidéo</label>
                        </div>
                        <div className="flex items-center">
                            <input id="type-text" name="project-type" type="radio" className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"/>
                            <label htmlFor="type-text" className="ml-3 block text-sm font-medium text-gray-700">Contenu Textuel</label>
                        </div>
                        <div className="flex items-center">
                            <input id="type-analysis" name="project-type" type="radio" className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"/>
                            <label htmlFor="type-analysis" className="ml-3 block text-sm font-medium text-gray-700">Analyse</p>
                        </div>
                    </div>
                </fieldset>
            </div>

          <div className="flex justify-end pt-5 space-x-4">
            <Link href="/projects" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Annuler
            </Link>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Créer le projet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProjectPage;
