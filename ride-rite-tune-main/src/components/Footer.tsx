import logo from "@/assets/logo-lumbras.jpg";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container px-4 flex flex-col items-center gap-3">
        <img src={logo} alt="Lumbras Bike" className="w-12 h-12 rounded-full object-cover border-2 border-primary/50" />
        <p className="font-heading text-lg font-bold tracking-wider text-primary">LUMBRAS BIKE</p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Lumbras Bike. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
