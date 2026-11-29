import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-[#030303] text-white py-24 px-4 md:px-8">
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-2 text-accent-blue hover:underline mb-12 group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Retour au portfolio
      </Link>
      <div className="glass-card p-8 md:p-12">
        <div className="flex items-center gap-4 mb-8">
          <ShieldCheck size={40} className="text-accent-blue" />
          <h1 className="text-4xl font-bold">Politique de <span className="text-accent-blue">Confidentialité</span></h1>
        </div>
        <div className="space-y-8 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Données transmises via le formulaire</h2>
            <p>Lorsque vous utilisez le formulaire de contact, les informations que vous saisissez (nom, adresse email, sujet et message) sont transmises au service Web3Forms afin de permettre la réception et le traitement de votre demande. Évitez d’y inclure des informations sensibles.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Services tiers</h2>
            <p>Le site charge les polices Inter et Orbitron depuis Google Fonts et utilise Vercel pour l’hébergement. Le formulaire dépend de Web3Forms. Ces services peuvent traiter certaines données techniques nécessaires à leur fonctionnement ; consultez leurs politiques respectives pour en savoir plus.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Cookies et mesure d’audience</h2>
            <p>Le code du portfolio ne met pas en place de système de publicité ou de mesure d’audience. Le fonctionnement des services tiers intégrés peut toutefois dépendre de leurs propres mécanismes techniques.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Contact et demandes</h2>
            <p>Pour toute question ou demande relative aux informations envoyées via le formulaire, contactez : <a className="text-accent-blue hover:underline" href="mailto:youssefzh850@gmail.com">youssefzh850@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  </div>
);

export default PrivacyPolicy;
