import { motion } from "framer-motion";
import heroBike from "@/assets/hero-bike.jpg";
import logo from "@/assets/logo-lumbras.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.img
        src={heroBike}
        alt="Oficina Lumbras Bike"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-background/70" />

      <div className="relative z-10 container text-center px-4">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mb-6 w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/30"
        >
          <img src={logo} alt="Lumbras Bike" className="w-full h-full object-cover" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-heading text-sm md:text-base tracking-[0.3em] text-primary mb-4"
        >
          DESDE 2000 · RIO GRANDE/RS
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10"
        >
          Excelência em manutenção, montagem e Bike Fit. Atendimento feito por quem vive o ciclismo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#servicos"
            className="bg-primary text-primary-foreground px-8 py-3 rounded font-heading text-sm font-semibold tracking-widest hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
          >
            NOSSOS SERVIÇOS
          </a>
          <a
            href="#contato"
            className="border border-foreground/30 text-foreground px-8 py-3 rounded font-heading text-sm font-semibold tracking-widest hover:border-primary hover:text-primary hover:scale-105 transition-all duration-300"
          >
            ENTRE EM CONTATO
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
