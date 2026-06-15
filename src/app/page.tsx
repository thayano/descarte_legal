"use client";

import { motion, Variants } from "framer-motion";
import { 
  BatteryWarning, 
  Mouse, 
  Cable, 
  Usb, 
  Keyboard, 
  ArrowRight,
  Building2,
  MapPin,
  Leaf
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/90 to-transparent z-10" />
          <Image 
            src="/assets/hero.png" 
            alt="Hero Background" 
            fill
            sizes="100vw"
            className="object-cover object-right opacity-80"
            priority
          />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-900/10 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm">
              <Leaf className="w-4 h-4" /> Guia de Conscientização
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-tight mb-6">
              Tecnologia com <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Consciência</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Entenda os riscos do lixo eletrônico para a saúde e o meio ambiente, e saiba exatamente como e onde descartar esses materiais de forma segura.
            </p>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#onde-descartar" 
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/30"
            >
              Saiba Onde Descartar
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="o-problema" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                Por que não jogar no lixo comum?
              </motion.h2>
              <motion.div variants={itemVariants} className="space-y-6 text-lg text-slate-600">
                <p>
                  O descarte incorreto de eletrônicos é uma <strong className="text-slate-900 font-semibold">ameaça silenciosa</strong>. Equipamentos velhos ou quebrados possuem componentes químicos e metais pesados como chumbo, mercúrio, cádmio e berílio.
                </p>
                <p>
                  Quando jogados no lixo comum, esses materiais acabam em aterros sanitários e lixões, onde podem vazar e contaminar o solo e os lençóis freáticos, afetando diretamente a água que consumimos e a nossa saúde, podendo causar doenças graves.
                </p>
              </motion.div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 aspect-square md:aspect-auto md:h-[600px]"
            >
              <Image 
                src="/assets/problem.png" 
                alt="Impacto do lixo eletrônico na natureza" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              O que é Lixo Eletrônico (E-Waste)?
            </h2>
            <p className="text-lg text-slate-600">
              Qualquer equipamento que dependa de energia elétrica, pilhas ou baterias e que não tenha mais utilidade. Veja os exemplos mais comuns no nosso dia a dia:
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {[
              { icon: BatteryWarning, title: "Pilhas e Baterias" },
              { icon: Mouse, title: "Mouses Quebrados" },
              { icon: Cable, title: "Cabos e Fios" },
              { icon: Usb, title: "Pendrives" },
              { icon: Keyboard, title: "Teclados" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl shadow-slate-200/40 border border-white group hover:border-emerald-200 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="onde-descartar" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Faça a sua parte. <br/>
              <span className="text-emerald-600">Descarte Corretamente.</span>
            </h2>
            <p className="text-lg text-slate-600">
              Temos locais específicos e preparados para receber e dar o destino correto a esses materiais.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-10 group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Building2 className="w-32 h-32 text-emerald-600" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-emerald-600 mb-8">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Ponto de Coleta na Empresa</h3>
              <p className="text-emerald-800/80 text-lg font-medium">Caixa de Coleta no Setor Administrativo</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-gray-100 border border-slate-200 p-10 group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <MapPin className="w-32 h-32 text-slate-600" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-600 mb-8">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Ecoponto Oficial da Cidade</h3>
              <p className="text-slate-600 text-lg font-medium">[Inserir Endereço do Ecoponto]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 text-center">
        <div className="container mx-auto px-6">
          <p className="text-2xl md:text-3xl font-display font-light text-slate-300 italic mb-6">
            "Pequenas ações geram grande impacto."
          </p>
          <div className="w-16 h-px bg-slate-700 mx-auto mb-6" />
          <p className="text-sm font-medium tracking-wide uppercase">
            Projeto de Extensão - Conscientização sobre E-Waste
          </p>
        </div>
      </footer>
    </main>
  );
}
