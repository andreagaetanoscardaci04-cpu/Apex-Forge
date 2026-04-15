/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { 
  Instagram, 
  Linkedin, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Dumbbell, 
  Zap, 
  Target, 
  Shield, 
  Users, 
  Star,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for reveal animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal, .gold-line').forEach(el => observer.observe(el));

    // Stats Counter Animation
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('.stat-number');
          counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target') || '0');
            const duration = 2000;
            const startTime = performance.now();
            
            const updateCounter = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const current = Math.floor(progress * target);
              counter.textContent = current.toLocaleString() + (counter.getAttribute('data-suffix') || '');
              
              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              }
            };
            requestAnimationFrame(updateCounter);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-bar');
    if (statsSection) statsObserver.observe(statsSection);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-primary selection:text-background">
      {/* 1. Barra di Navigazione */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-primary/20 py-4' : 'bg-transparent py-8'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-label text-3xl text-primary tracking-tighter">APEX FORGE</a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#chi-siamo" className="nav-link">Chi Siamo</a>
            <a href="#allenamento" className="nav-link">Allenamento</a>
            <a href="#abbonamenti" className="nav-link">Abbonamenti</a>
            <a href="#istruttori" className="nav-link">Istruttori</a>
            <a href="#contatti" className="nav-link">Contatti</a>
            <a href="#prova" className="btn-outline text-sm py-2 px-6">Prova Gratuita</a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-background z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <a href="#chi-siamo" onClick={() => setIsMenuOpen(false)} className="text-3xl font-label tracking-widest">Chi Siamo</a>
          <a href="#allenamento" onClick={() => setIsMenuOpen(false)} className="text-3xl font-label tracking-widest">Allenamento</a>
          <a href="#abbonamenti" onClick={() => setIsMenuOpen(false)} className="text-3xl font-label tracking-widest">Abbonamenti</a>
          <a href="#istruttori" onClick={() => setIsMenuOpen(false)} className="text-3xl font-label tracking-widest">Istruttori</a>
          <a href="#contatti" onClick={() => setIsMenuOpen(false)} className="text-3xl font-label tracking-widest">Contatti</a>
          <a href="#prova" onClick={() => setIsMenuOpen(false)} className="btn-primary">Prova Gratuita</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 bg-background">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_30%,#C9973A_0%,transparent_50%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 py-32 md:py-0 md:h-screen md:flex md:items-center">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center w-full">
            {/* Text content */}
            <div>
              <h1 className="text-7xl md:text-[100px] lg:text-[120px] leading-[0.85] font-display font-light mb-8 reveal" style={{ transitionDelay: '0.2s' }}>
                FORGIA IL TUO <br />
                <span className="text-primary italic">LIMITE</span>
              </h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-2xl mb-12 reveal" style={{ transitionDelay: '0.4s' }}>
                Dove la performance d'élite incontra la disciplina raffinata.
                Trasformati nell'ambiente di allenamento più esclusivo di Cagliari.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 reveal" style={{ transitionDelay: '0.6s' }}>
                <a href="#contatti" className="btn-primary text-center">Prenota un Tour</a>
                <a href="#allenamento" className="btn-outline text-center">Scopri i Programmi</a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="reveal" style={{ transitionDelay: '0.4s' }}>
              <div className="relative">
                <div className="absolute -inset-2 border border-primary/20"></div>
                <img
                  src="/gym-hero.webp"
                  alt="The Iron Office — Apex Forge gym floor"
                  className="w-full h-[50vh] md:h-[70vh] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 animate-bounce opacity-50">
          <div className="w-[1px] h-12 bg-primary"></div>
          <span className="font-label text-xs tracking-[0.3em] uppercase">Scroll</span>
        </div>
      </section>

      {/* 3. Barra Statistiche */}
      <section className="stats-bar bg-surface border-y border-primary/10 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
            {[
              { label: 'Membri', target: 1200, suffix: '+' },
              { label: 'Istruttori Esperti', target: 15, suffix: '' },
              { label: 'Discipline', target: 8, suffix: '' },
              { label: 'Anni di Eccellenza', target: 12, suffix: '' }
            ].map((stat, i) => (
              <div key={i} className={`text-center px-4 ${i < 3 ? 'md:border-r md:border-primary/20' : ''}`}>
                <div className="stat-number text-4xl md:text-6xl font-display text-primary mb-2" data-target={stat.target} data-suffix={stat.suffix}>0</div>
                <div className="font-label text-sm tracking-widest text-text-secondary uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Chi Siamo / Filosofia */}
      <section id="chi-siamo" className="py-24 md:py-40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="reveal">
              <div className="gold-line mb-8"></div>
              <span className="font-label text-primary tracking-[0.3em] text-sm mb-4 block">LA NOSTRA FILOSOFIA</span>
              <h2 className="text-5xl md:text-7xl mb-8 leading-tight">Non alleniamo solo i corpi. <br />Forgiamo identità.</h2>
              <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
                <p>
                  In Apex Forge, crediamo che la vera forza nasca dall'equilibrio tra intensità fisica e chiarezza mentale. Il nostro spazio è stato progettato per chi non accetta compromessi, offrendo un santuario urbano dove ogni dettaglio è curato per massimizzare il potenziale umano.
                </p>
                <p>
                  Non siamo solo una palestra; siamo una comunità d'élite unita dalla ricerca dell'eccellenza. Il nostro approccio personalizzato garantisce che ogni membro riceva l'attenzione e la guida necessarie per superare i propri limiti, in un ambiente che ispira disciplina e raffinatezza.
                </p>
              </div>
            </div>
            <div className="relative reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="aspect-[3/4] bg-surface border border-primary/30 p-4">
                <div className="w-full h-full relative overflow-hidden group">
                  <img
                    src="/gym-philosophy.jpg"
                    alt="Filosofia Apex Forge"
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-90 transition-all duration-1000"
                  />
                </div>
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border-l border-b border-primary/50 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Programmi di Allenamento */}
      <section id="allenamento" className="py-24 bg-surface/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <span className="font-label text-primary tracking-[0.3em] text-sm mb-4 block">COSA OFFRIAMO</span>
            <h2 className="text-5xl md:text-6xl">Discipline costruite per i risultati</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Zap />, title: 'Forza e Condizionamento', desc: 'Programmi basati sulla scienza per costruire potenza pura e resistenza atletica.' },
              { icon: <Target />, title: 'HIIT e Metabolico', desc: 'Sessioni ad alta intensità progettate per bruciare grassi e migliorare la capacità cardiovascolare.' },
              { icon: <Dumbbell />, title: 'Fitness Funzionale', desc: 'Movimenti naturali potenziati per migliorare la qualità della vita e le performance quotidiane.' },
              { icon: <Shield />, title: 'Boxe e Arti Marziali', desc: 'Disciplina e tecnica sotto la guida di maestri esperti in un ambiente controllato.' },
              { icon: <Users />, title: 'Yoga e Mobilità', desc: 'Recupero attivo e flessibilità per bilanciare l\'intensità dell\'allenamento pesante.' },
              { icon: <Star />, title: 'Personal Coaching', desc: 'Percorsi 1-a-1 sartoriali con i nostri istruttori d\'élite per obiettivi specifici.' }
            ].map((item, i) => (
              <div key={i} className="card-premium reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="text-primary mb-6">{item.icon}</div>
                <h3 className="text-2xl mb-4">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Perché Sceglierci */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          {[
            {
              title: 'Attrezzature all\'Avanguardia',
              desc: 'Brand premium, perfettamente manutenute, zero attese. Il meglio della tecnologia fitness mondiale a tua disposizione.',
              img: 'gym2',
              realImg: '/gym-equipment.jpg'
            },
            {
              title: 'Staff di Istruttori d\'Élite',
              desc: 'Professionisti certificati che trattano i tuoi obiettivi come i propri. Guida esperta per ogni singolo movimento.',
              img: 'gym3',
              realImg: '/gym-staff.webp',
              reverse: true
            },
            {
              title: 'Atmosfera Esclusiva',
              desc: 'Niente folla, niente rumore, nessun compromesso. Solo concentrazione e un ambiente raffinato per il tuo successo.',
              img: 'gym4',
              realImg: '/gym-atmosphere.jpg'
            }
          ].map((feature, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 mb-32 last:mb-0 ${feature.reverse ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 reveal">
                <h3 className="text-4xl md:text-5xl mb-6">{feature.title}</h3>
                <p className="text-text-secondary text-lg leading-relaxed">{feature.desc}</p>
                <div className="mt-8 w-20 h-[1px] bg-primary"></div>
              </div>
              <div className="flex-1 reveal" style={{ transitionDelay: '0.2s' }}>
                <div className="aspect-video bg-surface border border-primary/20 relative group overflow-hidden">
                  {'realImg' in feature && feature.realImg ? (
                    <img
                      src={feature.realImg}
                      alt={feature.title}
                      className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-90 transition-all duration-700"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-[url('https://picsum.photos/seed/${feature.img}/1200/800')] bg-cover bg-center grayscale opacity-40 group-hover:scale-105 transition-transform duration-700`}></div>
                  )}
                  <div className="absolute inset-0 border-[20px] border-background/50"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. I Nostri Istruttori */}
      <section id="istruttori" className="py-24 bg-surface/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <span className="font-label text-primary tracking-[0.3em] text-sm mb-4 block">IL TEAM</span>
            <h2 className="text-5xl md:text-6xl">Guidati dai Migliori</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Marco Valenti', role: 'Head Coach / Strength', bio: 'Ex atleta olimpico con 15 anni di esperienza nel condizionamento d\'élite.', img: '/coach-marco.avif' },
              { name: 'Elena Sanna', role: 'HIIT Specialist', bio: 'Esperta in trasformazione metabolica e allenamento ad alta intensità.', img: '/coach-elena.jpg', imgScale: 'scale-125', imgPosition: 'object-[center_10%]' },
              { name: 'Roberto Melis', role: 'Combat Master', bio: 'Cintura nera pluripremiata, focalizzato su tecnica e disciplina mentale.', img: '/coach-roberto.avif', imgPosition: 'object-[95%_center]' },
              { name: 'Giulia Costa', role: 'Yoga & Mobility', bio: 'Specializzata in recupero funzionale e bio-meccanica del movimento.', img: '/coach-giulia.jpg', imgPosition: 'object-[60%_center]' }
            ].map((coach, i) => (
              <div key={i} className="text-center reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full border border-primary/30 p-2">
                    <div className="w-full h-full rounded-full bg-surface overflow-hidden relative group">
                      {'img' in coach && coach.img ? (
                        <img
                          src={coach.img}
                          alt={coach.name}
                          className={`absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ${'imgScale' in coach && coach.imgScale ? coach.imgScale : 'group-hover:scale-110'} ${'imgPosition' in coach && coach.imgPosition ? coach.imgPosition : 'object-top'}`}
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-[url('https://picsum.photos/seed/coach${i}/400/400')] bg-cover bg-center grayscale opacity-60 group-hover:scale-110 transition-transform duration-500`}></div>
                      )}
                    </div>
                  </div>
                </div>
                <h3 className="text-3xl mb-2">{coach.name}</h3>
                <div className="font-label text-primary tracking-widest text-xs mb-4 uppercase">{coach.role}</div>
                <p className="text-text-secondary text-sm mb-6 px-4">{coach.bio}</p>
                <div className="flex justify-center space-x-4 text-text-secondary">
                  <a href="#" className="hover:text-primary transition-colors"><Instagram size={18} /></a>
                  <a href="#" className="hover:text-primary transition-colors"><Linkedin size={18} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Piani di Abbonamento */}
      <section id="abbonamenti" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <span className="font-label text-primary tracking-[0.3em] text-sm mb-4 block">ABBONAMENTI</span>
            <h2 className="text-5xl md:text-6xl">Scegli il Tuo Livello</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Essenziale */}
            <div className="card-premium reveal">
              <h3 className="text-3xl mb-2">Essenziale</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-display text-primary">€79</span>
                <span className="text-text-secondary ml-2">/mese</span>
              </div>
              <ul className="space-y-4 mb-10 text-text-secondary">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Accesso palestra 24/7</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Corsi collettivi base</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Spogliatoi premium</li>
              </ul>
              <button className="btn-outline w-full">Inizia Ora</button>
            </div>

            {/* Performance */}
            <div className="card-premium border-primary/50 scale-105 relative reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-background font-label text-xs tracking-widest px-4 py-1 uppercase">PIÙ SCELTO</div>
              <h3 className="text-3xl mb-2">Performance</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-display text-primary">€129</span>
                <span className="text-text-secondary ml-2">/mese</span>
              </div>
              <ul className="space-y-4 mb-10 text-text-secondary">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Tutto l'Essenziale</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> 1 Sessione PT / mese</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Consulenza nutrizionale</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Accesso a tutti i corsi</li>
              </ul>
              <button className="btn-primary w-full">Inizia Ora</button>
            </div>

            {/* Elite */}
            <div className="card-premium reveal" style={{ transitionDelay: '0.4s' }}>
              <h3 className="text-3xl mb-2">Elite</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-display text-primary">€199</span>
                <span className="text-text-secondary ml-2">/mese</span>
              </div>
              <ul className="space-y-4 mb-10 text-text-secondary">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Tutto il Performance</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Personal Training illimitato</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Prenotazione prioritaria</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-primary" /> Accesso lounge esclusiva</li>
              </ul>
              <button className="btn-outline w-full">Inizia Ora</button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonianze */}
      <section className="py-24 bg-surface/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <span className="font-label text-primary tracking-[0.3em] text-sm mb-4 block">I NOSTRI MEMBRI</span>
            <h2 className="text-5xl md:text-6xl">Risultati che Parlano da Soli</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Alessandro R.', plan: 'Elite', text: 'Apex Forge ha cambiato completamente il mio approccio all\'allenamento. L\'ambiente è stimolante e i coach sono di un altro livello.' },
              { name: 'Martina F.', plan: 'Performance', text: 'Cercavo una palestra che fosse anche bella da vivere. Qui ho trovato estetica e risultati concreti in pochi mesi.' },
              { name: 'Luca T.', plan: 'Performance', text: 'La qualità delle attrezzature è imbattibile. Finalmente una palestra a Cagliari dove non devi fare la fila per allenarti.' }
            ].map((test, i) => (
              <div key={i} className="card-premium reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="text-primary text-6xl font-display mb-6 opacity-30">“</div>
                <p className="text-lg italic mb-8 text-text-primary leading-relaxed">{test.text}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-xl">{test.name}</div>
                    <div className="font-label text-primary text-xs tracking-widest uppercase">{test.plan} Member</div>
                  </div>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Galleria Fotografica */}
      <section className="py-24">
        <div className="flex overflow-hidden group">
          {[
            { label: 'Attrezzature', img: 'gym5' },
            { label: 'Corsi', img: 'gym6' },
            { label: 'Lounge', img: 'gym7' },
            { label: 'Area Esterna', img: 'gym8' },
            { label: 'Eventi', img: 'gym9' }
          ].map((item, i) => (
            <div key={i} className="relative flex-1 h-[400px] min-w-[200px] overflow-hidden transition-all duration-700 hover:flex-[2] group/item">
              <div className={`absolute inset-0 bg-[url('https://picsum.photos/seed/${item.img}/800/800')] bg-cover bg-center grayscale opacity-40 group-hover/item:grayscale-0 group-hover/item:opacity-80 transition-all duration-700`}></div>
              <div className="absolute inset-0 bg-background/20 group-hover/item:bg-transparent transition-colors"></div>
              <div className="absolute bottom-10 left-10 opacity-0 group-hover/item:opacity-100 transition-opacity duration-500">
                <span className="font-label text-white text-xl tracking-widest uppercase">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Dove Siamo e Contatti */}
      <section id="contatti" className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div className="reveal">
              <h2 className="text-5xl md:text-6xl mb-12">Vieni a Trovarci</h2>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="font-label text-primary tracking-widest text-xs mb-2 uppercase">Indirizzo</div>
                    <p className="text-xl">Via Roma 42, Cagliari, Sardegna</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="font-label text-primary tracking-widest text-xs mb-2 uppercase">Telefono</div>
                    <p className="text-xl">+39 070 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                    <Clock size={20} />
                  </div>
                  <div className="w-full">
                    <div className="font-label text-primary tracking-widest text-xs mb-4 uppercase">Orari di Apertura</div>
                    <div className="space-y-2 text-text-secondary">
                      <div className="flex justify-between border-b border-primary/10 pb-2">
                        <span>Lunedì - Venerdì</span>
                        <span>06:00 - 23:00</span>
                      </div>
                      <div className="flex justify-between border-b border-primary/10 pb-2">
                        <span>Sabato</span>
                        <span>08:00 - 20:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Domenica</span>
                        <span>09:00 - 18:00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="mt-16 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" placeholder="Nome" className="bg-surface border border-primary/20 px-6 py-4 focus:outline-none focus:border-primary transition-colors" />
                  <input type="email" placeholder="Email" className="bg-surface border border-primary/20 px-6 py-4 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <textarea placeholder="Messaggio" rows={4} className="w-full bg-surface border border-primary/20 px-6 py-4 focus:outline-none focus:border-primary transition-colors"></textarea>
                <button type="submit" className="btn-primary w-full">Invia Messaggio</button>
              </form>
            </div>

            <div className="reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="w-full h-full min-h-[500px] bg-surface border border-primary/20 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/1200/1200')] bg-cover bg-center grayscale opacity-30"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-background animate-pulse mb-4">
                    <MapPin size={32} />
                  </div>
                  <div className="bg-background/80 backdrop-blur-md p-4 border border-primary/30 text-center">
                    <div className="font-label tracking-widest mb-1">APEX FORGE</div>
                    <div className="text-xs text-text-secondary">Cagliari, Via Roma 42</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="py-20 border-t border-primary/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center mb-16">
            <a href="#" className="font-label text-5xl text-primary tracking-tighter mb-8">APEX FORGE</a>
            <div className="flex space-x-8">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Linkedin size={24} /></a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Mail size={24} /></a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
            <div>
              <h4 className="font-label tracking-widest text-primary mb-6 uppercase">Programmi</h4>
              <ul className="space-y-4 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition-colors">Forza</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">HIIT</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Yoga</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Combat</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-label tracking-widest text-primary mb-6 uppercase">Azienda</h4>
              <ul className="space-y-4 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition-colors">Chi Siamo</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Filosofia</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Carriere</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-label tracking-widest text-primary mb-6 uppercase">Supporto</h4>
              <ul className="space-y-4 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Contatti</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-text-primary transition-colors">Termini</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-label tracking-widest text-primary mb-6 uppercase">Social</h4>
              <ul className="space-y-4 text-text-secondary">
                <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">Instagram</a></li>
                <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">Facebook</a></li>
                <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">LinkedIn</a></li>
                <li><a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-primary/10 text-center text-text-secondary text-sm">
            <p>© 2025 Apex Forge. Tutti i diritti riservati. Progettato per l'eccellenza.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
