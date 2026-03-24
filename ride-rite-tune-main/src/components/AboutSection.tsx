import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-secondary">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="font-heading text-sm tracking-[0.3em] text-primary mb-3">NOSSA HISTÓRIA</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
              SOBRE <span className="text-gradient">NÓS</span>
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-10 rounded-full" />
          </AnimatedSection>

          <AnimatedSection>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A Lumbras Bike foi criada em 12 de Agosto de 2000 tendo na excelência do atendimento e prestação de serviços seu foco.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Desde 2002 também oferece o serviço de ajustes ergonômicos (Bike Fit). Aqui o atendimento é feito por um ciclista que viveu o ciclismo competitivo e hoje aplica no uso diário da bicicleta todo seu conhecimento.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14">
            {[
              { number: "25+", label: "Anos de experiência" },
              { number: "2002", label: "Bike Fit desde" },
              { number: "100%", label: "Paixão pelo ciclismo" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ scale: 1.05, borderColor: "hsl(48, 96%, 53%)" }}
                className="bg-background/50 rounded p-6 border border-border transition-all duration-300"
              >
                <p className="font-heading text-3xl font-bold text-primary">{stat.number}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
