import type { NextPage } from 'next';

// This is a placeholder Card component. I will create a more robust one later.
const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
    <div>{children}</div>
  </div>
);

const DashboardPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Placeholder for a future header */}
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-xl font-bold text-gray-900">Tableau de Bord</h1>
      </header>

      <main className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Recent Projects Card */}
          <Card title="Projets Récents">
            <ul className="space-y-3">
              <li className="flex justify-between items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                <span>Campagne Vidéo - Été 2024</span>
                <span className="text-sm text-gray-500">Modifié il y a 2h</span>
              </li>
              <li className="flex justify-between items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                <span>Articles de Blog - SEO</span>
                <span className="text-sm text-gray-500">Modifié hier</span>
              </li>
              <li className="flex justify-between items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                <span>Analyse de performance T2</span>
                <span className="text-sm text-gray-500">Modifié le 20/08</span>
              </li>
            </ul>
          </Card>

          {/* Performance Stats Card */}
          <Card title="Statistiques Clés (30 jours)">
            <div className="space-y-4">
              <div>
                <p className="text-gray-600">Vues totales</p>
                <p className="text-2xl font-bold text-gray-900">125,430</p>
              </div>
              <div>
                <p className="text-gray-600">Taux d'engagement</p>
                <p className="text-2xl font-bold text-gray-900">5.8%</p>
              </div>
            </div>
          </Card>

          {/* Quick Access Card */}
          <Card title="Accès Rapide">
            <div className="flex flex-col space-y-3">
              <button className="text-left p-2 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold">
                + Créer une nouvelle vidéo
              </button>
              <button className="text-left p-2 rounded-md bg-gray-50 hover:bg-gray-100">
                Générer des titres d'articles
              </button>
              <button className="text-left p-2 rounded-md bg-gray-50 hover:bg-gray-100">
                Analyser les commentaires
              </button>
            </div>
          </Card>

           {/* Notifications Card */}
           <Card title="Notifications">
             <div className="space-y-3">
               <div className="p-2 border-l-4 border-blue-500 bg-blue-50">
                 <p className="font-semibold">Nouvelle fonctionnalité !</p>
                 <p className="text-sm text-gray-700">L'analyse prédictive est maintenant disponible.</p>
               </div>
               <div className="p-2 border-l-4 border-yellow-500 bg-yellow-50">
                 <p className="font-semibold">Alerte d'utilisation</p>
                 <p className="text-sm text-gray-700">Vous avez utilisé 80% de vos crédits vidéo.</p>
               </div>
             </div>
           </Card>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
