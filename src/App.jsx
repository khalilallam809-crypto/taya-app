import React, { useState, useEffect } from 'react';
import tayaLogo from './assets/logo.png';
import kidsImg from './assets/kids.png';
import classicImg from './assets/classic.png';
import familyImg from './assets/5l.png';
import ramadanImg from './assets/ramadan-offer.png';

import { 
  Droplets, 
  Sparkles, 
  Loader2, 
  Globe, 
  RefreshCw,
  Mail,
  MapPin,
  ChevronRight,
  Package,
  Baby
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hydrationData, setHydrationData] = useState({ weight: '', activity: 'modérée', climate: 'chaud' });
  const [hydrationResult, setHydrationResult] = useState(null);
  const [isLoadingHydration, setIsLoadingHydration] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const apiKey ="AIzaSyDuteVDl3V3yU1Jhh8wetyDKY5ECMqFdz8"; 

  const callGemini = async (prompt, systemInstruction) => {
    try {
      let retries = 0;
      const delays = [1000, 2000, 4000];
      while (retries < 3) {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: { parts: [{ text: systemInstruction }] }
          })
        });
        if (response.ok) {
          const data = await response.json();
          return data.candidates?.[0]?.content?.parts?.[0]?.text;
        }
        await new Promise(res => setTimeout(res, delays[retries]));
        retries++;
      }
      return "Désolé, une erreur est survenue.";
    } catch (error) {
      return "Erreur système.";
    }
  };

  const calculateHydration = async () => {
    if (!hydrationData.weight) return;
    setIsLoadingHydration(true);
    const prompt = `Calculer besoins eau: ${hydrationData.weight}kg, ${hydrationData.activity}, ${hydrationData.climate}.`;
    const system = "Expert santé. Réponse courte en français (20 mots).";
    const result = await callGemini(prompt, system);
    setHydrationResult(result);
    setIsLoadingHydration(false);
  };

  const askAiExpert = async () => {
    if (!aiQuery) return;
    setIsLoadingAi(true);
    const system = "Expert Taya Water. Réponds en français sur l'eau et minéraux.";
    const result = await callGemini(aiQuery, system);
    setAiResponse(result);
    setIsLoadingAi(false);
  };

  const products = [
    { id: 1, name: "Taya Kids", size: "33cl", desc: "Format pratique pour les petits aventuriers.", icon: <Baby className="text-pink-500" size={32} />, color: "bg-blue-50", img: kidsImg },
    { id: 2, name: "Taya Classique", size: "1.5 Litres", desc: "Idéale pour une hydratation quotidienne.", icon: <Droplets className="text-pink-500" size={32} />, color: "bg-pink-50", img: classicImg },
    { id: 3, name: "Taya Familial", size: "5 Litres", desc: "Maxi format pour une pureté durable.", icon: <Package className="text-slate-700" size={32} />, color: "bg-slate-50", img: familyImg }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-pink-100 selection:text-pink-900 scroll-smooth">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${
        scrolled ? 'bg-white/95 shadow-sm backdrop-blur-md border-b border-slate-100' : 'bg-transparent'
      }`}>
        <div className="flex items-center gap-3">
          <img src={tayaLogo} alt="Taya Logo" className="h-12 w-auto object-contain" />
          <span className="font-black text-2xl tracking-tighter uppercase">TAYA<span className="text-pink-600">WATER</span></span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-widest text-slate-500">
          <a href="#footer" className="hover:text-pink-600 transition-colors">À Propos</a>
          <a href="#products" className="hover:text-pink-600 transition-colors">Produits</a>
          <a href="#expert" className="hover:text-pink-600 transition-colors">Assistant IA</a>
          <a href="#footer" className="bg-slate-900 text-white px-7 py-3 rounded-2xl hover:bg-pink-600 transition-all shadow-xl font-bold uppercase tracking-wider">Contact</a>
        </div>
      </nav>

      {/* Hero Section - Pink Brand Ramadan Edition */}
      <section className="relative pt-48 pb-24 bg-gradient-to-b from-slate-50 to-white px-6 overflow-hidden border-b border-slate-100">
        <div className="absolute top-10 right-10 opacity-10 animate-pulse text-pink-500"><Sparkles size={120} /></div>
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-700 text-[11px] font-black uppercase rounded-full border border-pink-100 shadow-sm">
              <span className="text-lg">🌙</span> Offre Spéciale Ramadan • Tadjenanet
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-slate-950">Saha <br /><span className="text-pink-600 italic">Ramdankoum.</span></h1>
            <p className="text-slate-500 text-xl leading-relaxed max-w-lg font-medium">Taya vous accompagne durant ce mois sacré pour vous offrir une pureté exceptionnelle à chaque Ftour.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#products" className="bg-pink-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-pink-700 transition-all shadow-2xl shadow-pink-200 flex items-center gap-2">Découvrir l'offre <ChevronRight size={18} /></a>
            </div>
          </div>
          <div className="relative group flex justify-center items-center animate-in fade-in zoom-in duration-1000 delay-200">
            <div className="absolute inset-0 bg-pink-400 blur-[140px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative z-10 w-full max-w-sm aspect-[3/4] bg-white rounded-[4.5rem] shadow-2xl border border-pink-100 overflow-hidden transform group-hover:scale-105 transition-transform duration-1000 flex flex-col items-center justify-center p-6">
              <img src={ramadanImg} alt="Offre Ramadan" className="w-full h-full object-cover rounded-[3.5rem]" />
              <div className="absolute bottom-10 px-6 py-2 bg-pink-600 text-white rounded-full font-black text-sm shadow-xl animate-bounce">OFFRE : 5+1 GRATUIT</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-32 px-6 bg-slate-50/50">
        <div className="container mx-auto max-w-6xl text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-950">Nos Produits</h2>
          <div className="h-1.5 w-24 bg-pink-600 mx-auto rounded-full"></div>
          <div className="grid md:grid-cols-3 gap-8 mt-20 text-left">
            {products.map((product) => (
              <div key={product.id} className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="mb-8 aspect-square overflow-hidden flex items-center justify-center">
                  <img src={product.img} alt={product.name} className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-3xl font-black tracking-tighter text-slate-950 mb-2">{product.name}</h3>
                <div className="inline-block px-4 py-1.5 bg-pink-50 text-pink-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">{product.size}</div>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section id="expert" className="py-32 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center mb-24 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-950">Assistant TAYA</h2>
            <div className="h-1.5 w-24 bg-pink-600 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-slate-50 p-12 rounded-[4rem] border border-slate-100">
              <div className="flex items-center gap-4 mb-10"><RefreshCw size={28} className="text-pink-600" /><h3 className="text-2xl font-black uppercase tracking-tight">Hydratation</h3></div>
              <input type="number" value={hydrationData.weight} onChange={(e) => setHydrationData({...hydrationData, weight: e.target.value})} placeholder="Votre poids (kg)" className="w-full p-5 rounded-2xl bg-white mb-6 outline-none focus:border-pink-500 border-2 border-transparent transition-all" />
              <button onClick={calculateHydration} className="w-full bg-slate-950 text-white py-5 rounded-2xl font-black hover:bg-pink-600 transition-all">{isLoadingHydration ? <Loader2 className="animate-spin mx-auto" /> : "Calculer"}</button>
              {hydrationResult && <div className="mt-6 p-6 bg-pink-50 rounded-2xl text-pink-900 italic">{hydrationResult}</div>}
            </div>
            <div className="bg-slate-950 p-12 rounded-[4rem] text-white">
              <div className="flex items-center gap-4 mb-10"><Sparkles className="text-pink-500" size={28} /><h3 className="text-2xl font-black uppercase tracking-tight">Expert Taya</h3></div>
              <textarea value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} placeholder="Posez une question..." className="w-full bg-white/5 border-2 border-white/10 p-5 rounded-2xl h-44 outline-none focus:border-pink-500 mb-6" />
              <button onClick={askAiExpert} className="w-full bg-pink-600 text-white py-5 rounded-2xl font-black hover:bg-pink-700 transition-all">{isLoadingAi ? <Loader2 className="animate-spin mx-auto" /> : "Consulter"}</button>
              {aiResponse && <div className="mt-6 p-6 bg-white/5 rounded-3xl border border-white/10 text-slate-300">{aiResponse}</div>}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="py-24 bg-slate-950 text-white border-t border-white/5 relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pink-600/5 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10 text-left">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={tayaLogo} alt="Taya Logo" className="h-10 object-contain" />
              <span className="font-black text-2xl tracking-tighter uppercase">TAYA<span className="text-pink-600">WATER</span></span>
            </div>
            <p className="text-slate-500 text-[12px] font-bold uppercase tracking-widest leading-loose">La pureté au cœur de chaque goutte. <br /> Tadjenanet, Mila.</p>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase text-[11px] tracking-[0.2em]">Nos Formats</h4>
            <div className="flex gap-4">
              {[kidsImg, classicImg, familyImg].map((img, i) => (
                <div key={i} className="h-16 w-16 bg-white/5 rounded-xl p-2 border border-white/10 hover:bg-pink-600/20 transition-all">
                  <img src={img} alt="Taya" className="w-full h-full object-contain hover:scale-110 transition-transform" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 text-slate-400 font-bold uppercase text-[11px] tracking-[0.2em]">
            <h4 className="text-white">Localisation</h4>
            <div className="flex items-start gap-3"><MapPin size={18} className="text-pink-600" /><span>SARL Manbaa Taya, Tadjenanet, Mila</span></div>
            <div className="flex items-center gap-3"><Mail size={18} className="text-pink-600" /><span className="lowercase">contact@tayawater.com</span></div>
          </div>
          <div className="flex flex-col items-center md:items-end justify-center">
            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-700 md:text-right">© 2026 SARL MANBAA TAYA <br /> TOUS DROITS RÉSERVÉS</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;