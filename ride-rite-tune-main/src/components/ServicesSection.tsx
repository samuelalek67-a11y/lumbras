import { motion } from "framer-motion";
import { CircleDot, Disc3, Shield, Cog, Circle, Wrench, Package, User } from "lucide-react";

const services = [
  {
    icon: CircleDot,
    title: "Rodas",
    desc: "A escolha dos materiais, técnica de montagem e o cuidado com os detalhes fazem toda diferença. Equipamento e ferramentas só fazem a diferença quando manipulados com experiência.",
  },
  {
    icon: Disc3,
    title: "Suspensão",
    desc: "Suspensões, mesmo as mais simples precisam de manutenções preventivas e pós uso intenso. Preparamos o melhor para suas suspensões dianteira ou traseira.",
  },
  {
    icon: Shield,
    title: "Freios",
    desc: "Limpeza de disco e pastilhas, troca de componentes e fluídos, montagem de mangueiras e ajustes. Sem manutenção, performance e segurança sempre estarão comprometidas.",
  },
  {
    icon: Cog,
    title: "Transmissão",
    desc: "Câmbios, corrente, cassete, movimento central e coroas em sintonia. Alinhar gancheira e instalar produtos compatíveis para a melhor resposta, seja competição, trabalho ou lazer.",
  },
  {
    icon: Circle,
    title: "Tubeless",
    desc: "Sistema de tubeless feito de forma correta e com os melhores produtos, montados com técnica para aderência, tração e estabilidade — competindo, treinando ou no dia a dia.",
  },
  {
    icon: Wrench,
    title: "Geral",
    desc: "Desmontagem completa, lavagem de componentes com ferramentas específicas, remontagem sem excesso de aperto e lubrificação específica. Sua bicicleta sai zero bala.",
  },
  {
    icon: Package,
    title: "Montagens",
    desc: "Comprou sua bike pela internet? Aqui cada detalhe faz a diferença. Sua bike nova vai rodar com segurança após uma montagem de alto nível.",
  },
  {
    icon: User,
    title: "Bike Fit",
    desc: "Você é único, seu corpo não se adapta a fórmulas. O ajuste ergonômico faz com que suas medidas proporcionem a melhor aplicação dos movimentos sem risco de lesões e total aproveitamento da potência.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-heading text-sm tracking-[0.3em] text-primary mb-3">O QUE FAZEMOS</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            NOSSOS <span className="text-gradient">SERVIÇOS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, borderColor: "hsl(48, 96%, 53%)" }}
              className="group bg-card border border-border rounded p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              <motion.div whileHover={{ rotate: 10, scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <service.icon className="w-10 h-10 text-primary mb-4" />
              </motion.div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
