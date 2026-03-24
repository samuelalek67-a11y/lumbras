import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "ENDEREÇO",
    text: "Visconde do Rio Grande, 482\nRio Grande/RS",
    href: undefined,
  },
  {
    icon: Phone,
    title: "TELEFONE",
    text: "(53) 98403-1606",
    href: undefined,
  },
  {
    icon: MessageCircle,
    title: "WHATSAPP",
    text: "Fale agora",
    href: "https://wa.me/555384031606",
  },
];

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 bg-secondary">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-heading text-sm tracking-[0.3em] text-primary mb-3">FALE CONOSCO</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient">CONTATO</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex flex-col items-center gap-3"
            >
              {item.href ? (
                <motion.a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.a>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.div>
              )}
              <h3 className="font-heading text-sm tracking-wider text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
