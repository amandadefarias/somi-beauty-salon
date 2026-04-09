/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Scissors, 
  Sparkles, 
  Zap, 
  User, 
  Calendar, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Star, 
  Quote, 
  ArrowUpRight, 
  Instagram, 
  Facebook,
  Menu,
  X,
  ChevronRight,
  Bolt
} from "lucide-react";
import { useState, useEffect } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-header py-3 shadow-sm" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="text-2xl font-headline italic text-primary hover:scale-105 transition-transform duration-300">
            Somi Beauty
          </a>
          
          <div className="hidden md:flex gap-10 items-center font-headline font-medium tracking-tight">
            <a href="#servicos" className="text-on-surface hover:text-primary transition-colors">Serviços</a>
            <a href="#resultados" className="text-on-surface hover:text-primary transition-colors">Resultados</a>
            <a href="#localizacao" className="text-on-surface hover:text-primary transition-colors">Localização</a>
            <a href="#sobre" className="text-on-surface hover:text-primary transition-colors">Sobre</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block primary-gradient text-white px-6 py-2.5 rounded-lg font-semibold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20">
              Agendar Agora
            </button>
            <button 
              className="md:hidden text-on-surface"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-surface border-t border-outline-variant/10 p-6 flex flex-col gap-4 shadow-xl"
          >
            <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-headline">Serviços</a>
            <a href="#resultados" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-headline">Resultados</a>
            <a href="#localizacao" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-headline">Localização</a>
            <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-headline">Sobre</a>
            <button className="primary-gradient text-white px-6 py-3 rounded-lg font-semibold w-full">
              Agendar Agora
            </button>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10 order-2 lg:order-1"
            >
              <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-primary mb-6">
                Atelier de Beleza Premium
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight tracking-tight text-on-surface mb-8">
                Sua beleza, nossa paixão. <br/>
                <span className="italic font-normal text-primary-container">Realce sua essência.</span>
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-md leading-relaxed">
                No Somi Beauty Salon, transformamos o cuidado pessoal numa experiência sensorial de luxo e bem-estar no coração da Maia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="primary-gradient text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">
                  <Calendar className="w-5 h-5" />
                  Agendar via WhatsApp
                </button>
                <button className="bg-transparent border border-outline-variant/30 text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-all">
                  Ver Menu de Serviços
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-20">
                <img 
                  alt="Elegant woman" 
                  className="w-full h-full object-cover" 
                  src="https://i.pinimg.com/736x/a2/10/37/a210375351659ac28e8e38b76e0f8a53.jpg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl z-0"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl z-0"></div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-surface-container-low" id="servicos">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div 
              {...fadeIn}
              className="text-center mb-16"
            >
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">Nossos Serviços</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Excelência técnica combinada com os produtos mais exclusivos do mercado para resultados extraordinários.</p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { icon: Scissors, title: "Cabelo", desc: "Cortes artísticos, coloração premium e rituais de hidratação personalizados." },
                { icon: Sparkles, title: "Estética", desc: "Tratamentos faciais e corporais avançados para revitalizar sua pele." },
                { icon: Zap, title: "Laser", desc: "Depilação permanente com tecnologia de ponta, indolor e eficaz." },
                { icon: User, title: "Personalizado", desc: "Consultoria de imagem e planos de beleza exclusivos para você." }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  variants={fadeIn}
                  className="bg-surface-container-lowest p-8 rounded-2xl group hover:bg-primary transition-all duration-500 cursor-default"
                >
                  <service.icon className="w-10 h-10 text-primary group-hover:text-white mb-6 transition-colors" />
                  <h3 className="font-headline text-2xl font-bold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-on-surface-variant group-hover:text-white/80 transition-colors">{service.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24" id="resultados">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <motion.div {...fadeIn} className="max-w-xl">
                <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">Resultados Reais</h2>
                <p className="text-on-surface-variant">A confiança de nossas clientes é o nosso maior prémio. Explore alguns dos nossos trabalhos mais recentes.</p>
              </motion.div>
              <motion.a 
                {...fadeIn}
                href="#" 
                className="text-primary font-bold flex items-center gap-2 hover:underline group"
              >
                Ver Instagram @somibeauty
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://i.pinimg.com/736x/e6/59/9b/e6599be4f6bd076bc847c61f3215a5bd.jpg",
                "https://i.pinimg.com/1200x/ff/e4/31/ffe431a279388d674a8e127da9321437.jpg",
                "https://i.pinimg.com/736x/d2/c1/aa/d2c1aae41927dc1554970a8eb2a5a175.jpg",
                "https://i.pinimg.com/1200x/ff/da/28/ffda28118015c870c770c4fb0e7a9479.jpg"
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`aspect-square rounded-2xl overflow-hidden group ${i % 2 !== 0 ? "md:mt-8" : ""}`}
                >
                  <img 
                    src={img} 
                    alt={`Resultado ${i + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="text-center mb-16">
              <Quote className="w-16 h-16 text-primary-container/40 mx-auto mb-4" />
              <h2 className="font-headline text-4xl md:text-5xl font-bold">O que dizem nossas clientes</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Ana Silva", role: "Cliente regular", text: "A melhor experiência que já tive num salão. O atendimento é impecável e o resultado do meu cabelo superou todas as expectativas." },
                { name: "Maria João", role: "Cliente de Estética", text: "Espaço lindíssimo e profissionais de altíssimo nível. Sinto-me renovada cada vez que saio do Somi.", featured: true },
                { name: "Carla Rodrigues", role: "Cliente de Laser", text: "Finalmente encontrei um lugar que entende exatamente o que quero. O laser é fantástico e realmente indolor." }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  {...fadeIn}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-surface p-10 rounded-2xl flex flex-col gap-6 shadow-sm ${t.featured ? "border-t-4 border-primary" : ""}`}
                >
                  <div className="flex gap-1 text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="italic text-on-surface-variant leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-sm opacity-60">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 overflow-hidden" id="sobre">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-primary-container/10 absolute inset-0 -m-8 rounded-[3rem] -rotate-3"></div>
                <img 
                  alt="Professional Stylist" 
                  className="relative z-10 w-full h-[600px] object-cover rounded-[2rem] shadow-xl" 
                  src="https://i.pinimg.com/736x/c2/dc/d8/c2dcd88bf415dc7f55bb4ca2481c76eb.jpg"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8">Nossa Essência</h2>
                <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
                  <p>Fundado com a visão de criar um refúgio de tranquilidade e excelência, o Somi Beauty Salon nasceu da paixão pela beleza autêntica.</p>
                  <p>Acreditamos que cada cliente é única. A nossa equipa de especialistas dedica-se a entender a sua história para que possamos realçar o que há de melhor em si, utilizando técnicas inovadoras e um toque humano que faz toda a diferença.</p>
                  <p>Na Maia, somos mais do que um salão; somos o seu espaço de renovação e autoconfiança.</p>
                </div>
                <div className="mt-10 flex gap-12">
                  <div>
                    <p className="text-4xl font-headline font-bold text-primary">10+</p>
                    <p className="text-sm uppercase tracking-wider font-semibold text-on-surface-variant">Anos de Experiência</p>
                  </div>
                  <div>
                    <p className="text-4xl font-headline font-bold text-primary">5k+</p>
                    <p className="text-sm uppercase tracking-wider font-semibold text-on-surface-variant">Clientes Felizes</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-24 bg-surface-variant/30" id="localizacao">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div 
              {...fadeIn}
              className="bg-surface rounded-[2rem] overflow-hidden flex flex-col lg:grid lg:grid-cols-2 shadow-xl"
            >
              <div className="p-12 flex flex-col justify-center">
                <h2 className="font-headline text-4xl font-bold mb-6">Localização Privilegiada em Maia, Porto</h2>
                <p className="text-on-surface-variant mb-8 text-lg">Visite o nosso espaço premium. Estamos situados numa zona de fácil acesso, com estacionamento privativo para o seu total conforto.</p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Endereço</p>
                      <p className="text-on-surface-variant">Rua das Flores, 123, Maia, Porto</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Horário</p>
                      <p className="text-on-surface-variant">Seg - Sáb: 09:00 - 20:00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[400px] lg:h-auto relative">
                <img 
                  alt="Maia Porto" 
                  className="w-full h-full object-cover grayscale opacity-80" 
                  src="https://i.pinimg.com/736x/b9/7d/bc/b97dbcdeb574093286d02bfb33f55a6a.jpg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 primary-gradient opacity-5"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div {...fadeIn}>
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-8">Transforme sua autoestima hoje</h2>
              <p className="text-xl text-on-surface-variant mb-12">Não deixe o seu cuidado para depois. Reserve agora o seu momento de brilho e sinta a diferença de um serviço exclusivo.</p>
              <div className="flex flex-col items-center gap-8">
                <button className="primary-gradient text-white px-10 py-5 rounded-xl font-bold text-xl flex items-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-primary/30">
                  <MessageCircle className="w-6 h-6" />
                  Agendar via WhatsApp
                </button>
                <div className="flex items-center gap-2 text-primary font-semibold uppercase tracking-widest text-sm">
                  <Bolt className="w-5 h-5" />
                  Resposta em menos de 15 minutos
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <a href="#" className="text-2xl font-headline italic text-primary mb-4 block">Somi Beauty</a>
              <p className="text-sm text-on-surface-variant max-w-xs">
                © 2024 Somi Beauty Salon. Todos os direitos reservados. Maia, Porto.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
              <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
              <a href="#" className="hover:text-primary transition-colors">Termos</a>
              <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
