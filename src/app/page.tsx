"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  MessageCircle,
  ChevronDown,
  Menu,
  UtensilsCrossed,
  Fish,
  Wine,
  Flame,
  Palmtree,
  Heart,
  Sun,
} from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────

const WHATSAPP_URL =
  "https://wa.me/18494435678?text=Hola%2C%20quiero%20hacer%20una%20reservaci%C3%B3n%20en%20Casa%20Coco";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

const CRIOLLOS = [
  {
    name: "La Bandera",
    description: "Arroz blanco, habichuelas rojas y carne guisada — el plato nacional dominicano",
    price: "RD$ 480",
    image: "/images/menu/la-bandera.png",
  },
  {
    name: "Sancocho Dominicano",
    description: "Sustancioso caldo de 7 carnes con yuca, plátano, maíz y auyama",
    price: "RD$ 550",
    image: "/images/menu/sancocho.png",
  },
  {
    name: "Pollo a la Brasa",
    description: "Pollo entero asado a la parrilla con piel crujiente, papas fritas y ensalada",
    price: "RD$ 620",
    image: "/images/menu/pollo-brasa.png",
  },
  {
    name: "Mofongo",
    description: "Plátano machacado con ajo y chicharrón, servido en pilón de madera",
    price: "RD$ 450",
    image: "/images/menu/mofongo.png",
  },
  {
    name: "Chivo Guisado",
    description: "Cabra guisada a fuego lento con salsa de tomate especiada y arroz blanco",
    price: "RD$ 680",
    image: "/images/menu/chivo-guisado.png",
  },
  {
    name: "Mangú con Tres Golpes",
    description: "Plátano machacado con huevo frito, salami dominicano y queso frito",
    price: "RD$ 380",
    image: "/images/menu/mangu.png",
  },
];

const MARISCOS = [
  {
    name: "Pescado Frito",
    description: "Pescado entero dorado y crujiente acompañado de tostones y limón",
    price: "RD$ 720",
    image: "/images/menu/pescado-frito.png",
  },
  {
    name: "Camarones al Coco",
    description: "Camarones empanizados en coco tostado con salsa de frutas tropicales",
    price: "RD$ 850",
    image: "/images/menu/camarones-coco.png",
  },
  {
    name: "Langosta a la Parrilla",
    description: "Cola de langosta a la parrilla con mantequilla, arroz y vegetales",
    price: "RD$ 1,450",
    image: "/images/menu/langosta.png",
  },
  {
    name: "Ceviche Tropical",
    description: "Pescado fresco marinado en limón con aguacate, cebolla morada y cilantro",
    price: "RD$ 520",
    image: "/images/menu/ceviche.png",
  },
  {
    name: "Paella Marinera",
    description: "Arroz con azafrán, camarones, mejillones, calamar y langostinos",
    price: "RD$ 950",
    image: "/images/menu/paella.png",
  },
  {
    name: "Calamar Frito",
    description: "Anillos de calamar dorados con salsa marinera y salsa tártara",
    price: "RD$ 480",
    image: "/images/menu/calamar.png",
  },
];

const BEBIDAS = [
  {
    name: "Piña Colada",
    description: "Coctel clásico caribeño de ron, crema de coco y jugo de piña",
    price: "RD$ 320",
    image: "/images/menu/pina-colada.png",
  },
  {
    name: "Mama Juana",
    description: "Bebida tradicional dominicana con hierbas, ron y miel — única en el país",
    price: "RD$ 350",
    image: "/images/menu/mama-juana.png",
  },
  {
    name: "Coco Frío",
    description: "Agua de coco natural directamente de la palma, fresca y nutritiva",
    price: "RD$ 150",
    image: "/images/menu/coco-frio.png",
  },
  {
    name: "Mojito Dominicano",
    description: "Ron blanco con menta fresca, limón, azúcar y soda bien fría",
    price: "RD$ 280",
    image: "/images/menu/mojito.png",
  },
  {
    name: "Batida de Frutas",
    description: "Licuado cremoso de frutas tropicales frescas: mango, plátano o chinola",
    price: "RD$ 200",
    image: "/images/menu/batida.png",
  },
  {
    name: "Cerveza Artesanal",
    description: "Cerveza local artesanal rubia, fresca y refrescante de la región",
    price: "RD$ 250",
    image: "/images/menu/cerveza.png",
  },
];

const GALLERY_IMAGES = [
  { src: "/images/hero-coco.png", alt: "Terraza tropical" },
  { src: "/images/interior-coco.png", alt: "Interior acogedor" },
  { src: "/images/food-coco.png", alt: "Comida criolla" },
  { src: "/images/seafood-coco.png", alt: "Mariscos frescos" },
  { src: "/images/drinks-coco.png", alt: "Cócteles tropicales" },
];

// ─── Animation Wrapper ────────────────────────────────────────────────────────

function FadeInWhenVisible({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0C2F1F]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3">
            <Image
              src="/images/logo-coco.png"
              alt="Casa Coco Logo"
              width={50}
              height={50}
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full"
            />
            <div className="flex flex-col leading-tight">
              <span
                className={`font-serif text-lg sm:text-xl font-bold transition-colors ${
                  scrolled ? "text-white" : "text-white"
                }`}
              >
                Casa Coco
              </span>
              <span
                className={`text-[10px] sm:text-xs tracking-[0.2em] uppercase transition-colors ${
                  scrolled ? "text-[#E9C46A]" : "text-[#E9C46A]"
                }`}
              >
                Restaurante
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  scrolled
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="ml-3 rounded-full bg-[#E9C46A] text-[#0C2F1F] hover:bg-[#d4b05c] font-bold"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Reservar
              </a>
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                  aria-label="Abrir menú"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-[#0C2F1F] p-0 border-[#2D6A4F]">
                <SheetHeader className="p-6 bg-[#1A4D2E]">
                  <SheetTitle className="flex items-center gap-3 text-[#E9C46A]">
                    <Image
                      src="/images/logo-coco.png"
                      alt="Logo"
                      width={36}
                      height={36}
                      className="rounded-full"
                    />
                    <span className="font-serif">Casa Coco</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-1 p-4">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <a
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:bg-[#1A4D2E] hover:text-white transition-colors font-medium"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  ))}
                  <Separator className="my-2 bg-[#2D6A4F]" />
                  <SheetClose asChild>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#20bd5a] transition-colors"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Reservar Mesa
                    </a>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-coco.png"
          alt="Casa Coco Restaurante"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C2F1F]/70 via-[#0C2F1F]/40 to-[#0C2F1F]/80" />
      </div>

      <div className="relative z-10 text-center text-white px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Badge
            variant="outline"
            className="mb-6 border-[#E9C46A]/60 text-[#E9C46A] px-4 py-1.5 text-sm backdrop-blur-sm bg-white/5"
          >
            <Sun className="h-3.5 w-3.5 mr-1.5" />
            Sabor Caribeño en Sosúa
          </Badge>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-3">
            Casa <span className="text-[#E9C46A]">Coco</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/80 mb-4 font-light">
            Restaurante &amp; Bar Tropical
          </p>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Gastronomía dominicana y caribeña en un ambiente tropical y acogedor.
            Donde cada plato cuenta la historia de la isla.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#E9C46A] text-[#0C2F1F] hover:bg-[#d4b05c] px-8 h-12 text-base font-bold"
            >
              <a href="#menu">Ver Menú</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/40 text-white hover:bg-white/10 hover:text-white px-8 h-12 text-base backdrop-blur-sm"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Reservar Mesa
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a
            href="#nosotros"
            className="flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Descubre</span>
            <ChevronDown className="h-5 w-5 animate-bounce-scroll" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────

function AboutSection() {
  const features = [
    {
      icon: Flame,
      title: "Cocina Criolla",
      desc: "Recetas tradicionales dominicanas con sabores auténticos de la isla",
    },
    {
      icon: Fish,
      title: "Mariscos Frescos",
      desc: "Pescados y mariscos del día, directamente del océano a tu mesa",
    },
    {
      icon: Palmtree,
      title: "Ambiente Tropical",
      desc: "Terraza al aire libre rodeada de naturaleza caribeña",
    },
    {
      icon: Heart,
      title: "Hecho con Amor",
      desc: "Cada plato preparado con ingredientes frescos y recetas de familia",
    },
  ];

  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-[#FFFBF0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <FadeInWhenVisible>
            <div className="relative order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/interior-coco.png"
                  alt="Interior de Casa Coco"
                  width={600}
                  height={500}
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-[#E76F51] text-white rounded-xl px-5 py-3 shadow-lg">
                <p className="font-serif text-2xl font-bold">4.6</p>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-300 text-yellow-300" />
                  ))}
                </div>
                <p className="text-xs text-white/80 mt-0.5">Google Reviews</p>
              </div>
            </div>
          </FadeInWhenVisible>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <FadeInWhenVisible>
              <p className="text-[#2D6A4F] font-semibold text-sm tracking-widest uppercase mb-3">
                Nuestra Esencia
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C2F1F] mb-6">
                Bienvenidos a Casa Coco
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  En el corazón vibrante de Sosúa, República Dominicana,{" "}
                  <span className="font-semibold text-[#E76F51]">
                    Casa Coco
                  </span>{" "}
                  es más que un restaurante — es una experiencia caribeña
                  completa. Nuestro espacio al aire libre, rodeado de palmeras y
                  brisa tropical, te transporta al alma misma de la isla.
                </p>
                <p>
                  Nuestra cocina celebra los sabores auténticos de la
                  gastronomía dominicana y caribeña: desde el clásico Sancocho
                  hasta nuestros mariscos frescos del día, cada plato es un
                  homenaje a las recetas tradicionales y a los ingredientes
                  locales más frescos.
                </p>
                <p>
                  Con una barra de cócteles tropicales donde la Piña Colada y la
                  Mama Juana son protagonistas, Casa Coco es el lugar perfecto
                  para disfrutar con familia, amigos o esa persona especial.
                  ¡Te esperamos!
                </p>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 sm:mt-20">
          {features.map((feature, i) => (
            <FadeInWhenVisible key={feature.title} delay={0.1 * i}>
              <Card className="bg-white border-[#2D6A4F]/10 hover:border-[#2D6A4F]/30 hover:shadow-lg transition-all py-6 gap-4 group">
                <CardContent className="flex flex-col items-center text-center gap-3 px-4">
                  <div className="w-14 h-14 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center group-hover:bg-[#2D6A4F]/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-[#2D6A4F]" />
                  </div>
                  <h3 className="font-semibold text-[#0C2F1F] text-base">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Menu Section ─────────────────────────────────────────────────────────────

function MenuSection() {
  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#0C2F1F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible className="text-center mb-12">
          <p className="text-[#E9C46A] font-semibold text-sm tracking-widest uppercase mb-3">
            Nuestras Especialidades
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Nuestro Menú
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Descubre los sabores auténticos del Caribe dominicano. Platos criollos,
            mariscos frescos y cócteles tropicales preparados con ingredientes de la isla.
          </p>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.2}>
          <Tabs defaultValue="criollos" className="w-full">
            <TabsList className="mx-auto flex h-auto p-1 bg-[#1A4D2E] rounded-full mb-10 border border-[#2D6A4F]">
              <TabsTrigger
                value="criollos"
                className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-[#E76F51] data-[state=active]:text-white data-[state=inactive]:text-white/60 gap-2"
              >
                <Flame className="h-4 w-4" />
                <span className="hidden sm:inline">Platos Criollos</span>
                <span className="sm:hidden">Criollos</span>
              </TabsTrigger>
              <TabsTrigger
                value="mariscos"
                className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-[#E9C46A] data-[state=active]:text-[#0C2F1F] data-[state=inactive]:text-white/60 gap-2"
              >
                <Fish className="h-4 w-4" />
                <span className="hidden sm:inline">Mariscos</span>
                <span className="sm:hidden">Mariscos</span>
              </TabsTrigger>
              <TabsTrigger
                value="bebidas"
                className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white data-[state=inactive]:text-white/60 gap-2"
              >
                <Wine className="h-4 w-4" />
                <span className="hidden sm:inline">Bebidas &amp; Cócteles</span>
                <span className="sm:hidden">Bebidas</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="criollos">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CRIOLLOS.map((item, i) => (
                  <MenuCard key={item.name} item={item} delay={i * 0.08} accent="coral" />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="mariscos">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {MARISCOS.map((item, i) => (
                  <MenuCard key={item.name} item={item} delay={i * 0.08} accent="gold" />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="bebidas">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {BEBIDAS.map((item, i) => (
                  <MenuCard key={item.name} item={item} delay={i * 0.08} accent="green" />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}

function MenuCard({
  item,
  delay,
  accent,
}: {
  item: { name: string; description: string; price: string; image: string };
  delay: number;
  accent: "coral" | "gold" | "green";
}) {
  const accentColors = {
    coral: "bg-[#E76F51]",
    gold: "bg-[#E9C46A] text-[#0C2F1F]",
    green: "bg-[#2D6A4F]",
  };

  return (
    <FadeInWhenVisible delay={delay}>
      <Card className="overflow-hidden bg-[#1A4D2E] border-[#2D6A4F]/50 hover:border-[#2D6A4F] hover:shadow-xl transition-all duration-300 group py-0 gap-0">
        <div className="h-52 relative overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C2F1F]/60 via-transparent to-transparent" />
          <div className={`absolute bottom-3 right-3 ${accentColors[accent]} rounded-full px-3 py-1 text-sm font-bold shadow-sm`}>
            {item.price}
          </div>
        </div>
        <CardContent className="p-5 gap-2">
          <h3 className="font-serif font-bold text-white text-lg">
            {item.name}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed">
            {item.description}
          </p>
        </CardContent>
      </Card>
    </FadeInWhenVisible>
  );
}

// ─── Gallery Section ──────────────────────────────────────────────────────────

function GallerySection() {
  return (
    <section id="galeria" className="py-20 sm:py-28 bg-[#FFFBF0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible className="text-center mb-12">
          <p className="text-[#2D6A4F] font-semibold text-sm tracking-widest uppercase mb-3">
            Nuestras Imágenes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C2F1F] mb-4">
            Galería Tropical
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Un vistazo a nuestro espacio, nuestros platillos y la experiencia
            caribeña que te espera en Casa Coco.
          </p>
        </FadeInWhenVisible>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map((img, i) => (
            <FadeInWhenVisible key={img.src} delay={i * 0.1}>
              <div className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={i % 2 === 0 ? 400 : 500}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C2F1F]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-medium text-sm">{img.alt}</p>
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contacto" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible className="text-center mb-12">
          <p className="text-[#2D6A4F] font-semibold text-sm tracking-widest uppercase mb-3">
            Visítanos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C2F1F] mb-4">
            Contáctanos
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Encuéntranos en el corazón de Sosúa o haz tu reservación por WhatsApp.
          </p>
        </FadeInWhenVisible>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <FadeInWhenVisible>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200 h-[350px] sm:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.1!2d-70.5126!3d19.7594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb1e36cdc3a1bd5%3A0xba55abfc9e7b584c!2sRestaurante%2C%20Casa%20Coco!5e0!3m2!1ses!2sdo!4v1710000000000!5m2!1ses!2sdo"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Casa Coco"
              />
            </div>
          </FadeInWhenVisible>

          {/* Contact Info */}
          <FadeInWhenVisible delay={0.2}>
            <div className="flex flex-col gap-6 h-full justify-center">
              <Card className="border-stone-100 hover:border-[#2D6A4F]/20 hover:shadow-md transition-all py-5 gap-0">
                <CardContent className="flex items-start gap-4 px-6 py-0">
                  <div className="w-12 h-12 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">Dirección</h3>
                    <p className="text-stone-500 text-sm">
                      Sosúa 57000, República Dominicana
                      <br />
                      (Calle Ayuntamiento, centro de Sosúa)
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-stone-100 hover:border-[#2D6A4F]/20 hover:shadow-md transition-all py-5 gap-0">
                <CardContent className="flex items-start gap-4 px-6 py-0">
                  <div className="w-12 h-12 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">Teléfono</h3>
                    <a
                      href="tel:+18494435678"
                      className="text-[#E76F51] hover:underline font-medium text-sm"
                    >
                      +1 849-443-5678
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-stone-100 hover:border-[#2D6A4F]/20 hover:shadow-md transition-all py-5 gap-0">
                <CardContent className="flex items-start gap-4 px-6 py-0">
                  <div className="w-12 h-12 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">Horario</h3>
                    <p className="text-stone-500 text-sm">
                      Lunes a Domingo
                      <br />
                      11:00 AM - 11:00 PM
                    </p>
                    <Badge
                      variant="secondary"
                      className="mt-2 bg-green-50 text-green-700 border border-green-200 text-xs"
                    >
                      Abierto ahora
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Button
                asChild
                size="lg"
                className="w-full rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] h-14 text-base font-semibold gap-2 shadow-lg shadow-green-200"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Escribir por WhatsApp
                </a>
              </Button>
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#0C2F1F] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo-coco.png"
                alt="Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
                <p className="font-serif font-bold text-lg">Casa Coco</p>
                <p className="text-[#E9C46A] text-xs tracking-wider uppercase">
                  Restaurante &amp; Bar
                </p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Sabor caribeño auténtico en el corazón de Sosúa. Gastronomía
              dominicana, mariscos frescos y los mejores cócteles tropicales.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E9C46A]">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E9C46A]">
              Menú
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#menu" className="text-white/40 hover:text-white transition-colors text-sm">
                  Platos Criollos
                </a>
              </li>
              <li>
                <a href="#menu" className="text-white/40 hover:text-white transition-colors text-sm">
                  Mariscos Frescos
                </a>
              </li>
              <li>
                <a href="#menu" className="text-white/40 hover:text-white transition-colors text-sm">
                  Bebidas &amp; Cócteles
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E9C46A]">
              Síguenos
            </h4>
            <div className="flex gap-3 mb-6">
              {[
                { name: "Facebook", letter: "F", url: "https://m.facebook.com" },
                { name: "Instagram", letter: "I", url: "#" },
                { name: "TikTok", letter: "T", url: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E9C46A] hover:text-[#0C2F1F] flex items-center justify-center transition-colors text-white/60"
                >
                  <span className="text-xs font-bold">{social.letter}</span>
                </a>
              ))}
            </div>
            <p className="text-white/40 text-sm">
              <Phone className="h-3.5 w-3.5 inline mr-1.5" />
              +1 849-443-5678
            </p>
          </div>
        </div>

        <Separator className="bg-white/10 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-white/25 text-sm">
          <p>
            © 2026 Casa Coco Restaurante. Todos los derechos reservados.
          </p>
          <p>
            Sosúa, República Dominicana 🇩🇴
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Floating Button ─────────────────────────────────────────────────

function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-green-300/50 hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300 animate-pulse-green"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
    </a>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
