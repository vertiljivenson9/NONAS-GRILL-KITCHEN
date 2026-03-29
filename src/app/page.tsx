"use client";

import { useState, useRef } from "react";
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
  MessageCircle,
  ChevronDown,
  Menu,
  Flame,
  UtensilsCrossed,
  Sparkles,
  Star,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/18095711529?text=Hola%2C%20quiero%20hacer%20una%20reservaci%C3%B3n%20en%20Nona's%20Grill";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

const PARRILLA = [
  { name: "Ribeye 14oz", description: "Corte premium con chimichurri y ajo asado", price: "RD$ 1,200", image: "/images/menu/ribeye.png" },
  { name: "Costillas BBQ", description: "Costillas de cerdo glaseadas con salsa ahumada", price: "RD$ 850", image: "/images/menu/costillas-bbq.png" },
  { name: "Pollo a la Parrilla", description: "Pechuga marinada en hierbas con papas gratinadas", price: "RD$ 580", image: "/images/menu/pollo-parilla.png" },
  { name: "T-Bone Steak", description: "Corte T-Bone 500g con reducción de vino tinto", price: "RD$ 1,350", image: "/images/menu/t-bone.png" },
  { name: "Chorizo Argentino", description: "Chorizo a la parrilla con pimientos asados", price: "RD$ 420", image: "/images/menu/chorizo.png" },
  { name: "Parrilla Mixta", description: "Selección de carnes para dos con vegetales grillados", price: "RD$ 2,200", image: "/images/menu/parrilla-mixta.png" },
];

const HAMBURGUESAS = [
  { name: "Smash Burger", description: "Doble carne, cheddar, cebolla caramelizada y salsa especial", price: "RD$ 520", image: "/images/menu/smash-burger.png" },
  { name: "Clásica Cheeseburger", description: "Carne jugosa con queso americano, lechuga y tomate", price: "RD$ 450", image: "/images/menu/cheeseburger.png" },
  { name: "Chicken Burger", description: "Pollo crujiente con slaw, pickles y salsa ranch", price: "RD$ 480", image: "/images/menu/chicken-burger.png" },
  { name: "BBQ Bacon Burger", description: "Carne, bacon crocante, queso cheddar y salsa BBQ", price: "RD$ 550", image: "/images/menu/bbq-burger.png" },
  { name: "Veggie Burger", description: "Hamburguesa de planta con aguacate y queso suizo", price: "RD$ 460", image: "/images/menu/veggie-burger.png" },
  { name: "Nachos Supreme", description: "Chips con queso fundido, pollo, jalapeños y guacamole", price: "RD$ 480", image: "/images/menu/nachos.png" },
];

const ENSALADAS = [
  { name: "Ensalada César", description: "Lechuga romana, parmesano, crutones y aderezo César", price: "RD$ 380", image: "/images/menu/cesar.png" },
  { name: "Ensalada de Salmón", description: "Mix de greens con salmón grillado y aguacate", price: "RD$ 520", image: "/images/menu/salmon-salad.png" },
  { name: "Sweet Potato Fries", description: "Camotes fritos crujientes con sal marina y dipping", price: "RD$ 280", image: "/images/menu/sweet-fries.png" },
  { name: "Salmón a la Parrilla", description: "Filete de salmón con quinoa y vegetales asados", price: "RD$ 750", image: "/images/menu/salmon.png" },
  { name: "Dark Mojito", description: "Ron oscuro, ginger beer, lima y menta fresca", price: "RD$ 320", image: "/images/menu/mojito-dark.png" },
  { name: "Cerveza Artesanal", description: "Cerveza local rubia artesanal, fresca y refrescante", price: "RD$ 250", image: "/images/menu/craft-beer.png" },
];

const GALLERY_IMAGES = [
  { src: "/images/hero-grill.png", alt: "Fachada del restaurante" },
  { src: "/images/interior-grill.png", alt: "Interior moderno" },
  { src: "/images/grill-meat.png", alt: "Carnes a la parrilla" },
  { src: "/images/burgers.png", alt: "Hamburguesas gourmet" },
  { src: "/images/seafood-grill.png", alt: "Mariscos grillados" },
];

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── NAVBAR ───────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#1B1B1B]/95 backdrop-blur-md shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3">
            <Image src="/images/logo-grill.png" alt="Logo" width={50} height={50} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full" />
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-lg sm:text-xl font-bold text-white">Nona&apos;s <span className="text-[#E85D2C]">Grill</span></span>
              <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#F4A236]">&amp; Kitchen</span>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="px-4 py-2 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all">{l.label}</a>
            ))}
            <Button asChild className="ml-3 rounded-full bg-[#E85D2C] text-white hover:bg-[#d04f22] font-bold"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Reservar</a></Button>
          </div>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="p-2 rounded-lg text-white hover:bg-white/10" aria-label="Menú"><Menu className="h-6 w-6" /></button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-[#1B1B1B] p-0 border-[#333]">
                <SheetHeader className="p-6 bg-[#262626]">
                  <SheetTitle className="flex items-center gap-3 text-[#F4A236]">
                    <Image src="/images/logo-grill.png" alt="Logo" width={36} height={36} className="rounded-full" />
                    <span className="font-serif">Nona&apos;s Grill</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-1 p-4">
                  {NAV_LINKS.map((l) => (
                    <SheetClose asChild key={l.href}>
                      <a href={l.href} className="px-4 py-3 rounded-lg text-white/70 hover:bg-[#333] hover:text-white font-medium transition-colors">{l.label}</a>
                    </SheetClose>
                  ))}
                  <Separator className="my-2 bg-[#333]" />
                  <SheetClose asChild>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#20bd5a]">
                      <MessageCircle className="h-5 w-5" /> Reservar Mesa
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

/* ─── HERO ─────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/hero-grill.png" alt="Nona's Grill" fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B1B1B]/70 via-[#1B1B1B]/40 to-[#1B1B1B]/80" />
      </div>
      <div className="relative z-10 text-center text-white px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <Badge variant="outline" className="mb-6 border-[#E85D2C]/60 text-[#E85D2C] px-4 py-1.5 text-sm backdrop-blur-sm bg-white/5">
            <Flame className="h-3.5 w-3.5 mr-1.5" /> Parrilla &amp; Cocina de Autor
          </Badge>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-2">Nona&apos;s</h1>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F4A236] mb-4 font-light italic">Grill &amp; Kitchen</p>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light">Donde el fuego conoce el sabor — Sosúa, República Dominicana</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full bg-[#E85D2C] text-white hover:bg-[#d04f22] px-8 h-12 text-base font-bold"><a href="#menu">Ver Menú</a></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/40 text-white hover:bg-white/10 hover:text-white px-8 h-12 backdrop-blur-sm"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Reservar Mesa</a></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <a href="#nosotros" className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors">
            <span className="text-xs tracking-widest uppercase">Descubre</span>
            <ChevronDown className="h-5 w-5 animate-bounce-scroll" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ABOUT ────────────────────────────────────────────── */
function About() {
  const features = [
    { icon: Flame, title: "Cortes Premium", desc: "Los mejores cortes de carne seleccionados para el grill perfecto" },
    { icon: UtensilsCrossed, title: "Hamburguesas Artesanales", desc: "Recetas únicas con ingredientes frescos y pan artesanal" },
    { icon: Sparkles, title: "Cocina al Fuego", desc: "Técnica de parrilla profesional con carbón y leña natural" },
    { icon: Star, title: "Ingredientes Selectos", desc: "Productos de primera calidad, locales e importados" },
  ];
  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-[#1B1B1B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <FadeIn>
              <p className="text-[#E85D2C] font-semibold text-sm tracking-widest uppercase mb-3">Nuestra Historia</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Sobre Nosotros</h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>En el corazón de Sosúa nace <span className="font-semibold text-[#F4A236]">Nona&apos;s Grill &amp; Kitchen</span> — un espacio donde la pasión por la parrilla se fusiona con la creatividad culinaria. Nuestro concepto combina lo mejor de la grillada americana con el toque caribeño que caracteriza a la región.</p>
                <p>Con una cocina abierta donde puedes ver a nuestros chefs en acción, cada corte es preparado a la medida: desde un jugoso Ribeye 14oz hasta nuestras hamburguesas artesanales que se han convertido en las favoritas de Sosúa.</p>
                <p>Tanto si buscas una cena íntima, una salida entre amigos o una celebración familiar, Nona&apos;s Grill ofrece una experiencia gastronómica inolvidable con sabores intensos y un ambiente moderno y acogedor.</p>
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/interior-grill.png" alt="Interior" width={600} height={500} className="w-full h-[400px] sm:h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#E85D2C] text-white rounded-xl px-5 py-3 shadow-lg">
                <p className="font-serif text-2xl font-bold">Open Fire</p>
                <p className="text-sm text-white/80">Cocina al fuego</p>
              </div>
            </div>
          </FadeIn>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 sm:mt-20">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={0.1 * i}>
              <Card className="bg-[#262626] border-[#333] hover:border-[#E85D2C]/30 hover:shadow-lg transition-all py-6 gap-4 group">
                <CardContent className="flex flex-col items-center text-center gap-3 px-4">
                  <div className="w-14 h-14 rounded-full bg-[#E85D2C]/10 flex items-center justify-center group-hover:bg-[#E85D2C]/20 transition-colors">
                    <f.icon className="h-6 w-6 text-[#E85D2C]" />
                  </div>
                  <h3 className="font-semibold text-white text-base">{f.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MENU ─────────────────────────────────────────────── */
function MenuSection() {
  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-[#E85D2C] font-semibold text-sm tracking-widest uppercase mb-3">De Nuestra Parrilla</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B] mb-4">Nuestro Menú</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Cortes premium, hamburguesas artesanales y opciones frescas preparadas al fuego con los mejores ingredientes.</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Tabs defaultValue="parrilla" className="w-full">
            <TabsList className="mx-auto flex h-auto p-1 bg-[#1B1B1B] rounded-full mb-10">
              <TabsTrigger value="parrilla" className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-[#E85D2C] data-[state=active]:text-white data-[state=inactive]:text-white/50 gap-2">
                <Flame className="h-4 w-4" /><span className="hidden sm:inline">Parrilla</span><span className="sm:hidden">Parrilla</span>
              </TabsTrigger>
              <TabsTrigger value="hamburguesas" className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-[#F4A236] data-[state=active]:text-[#1B1B1B] data-[state=inactive]:text-white/50 gap-2">
                <UtensilsCrossed className="h-4 w-4" /><span className="hidden sm:inline">Hamburguesas</span><span className="sm:hidden">Burgers</span>
              </TabsTrigger>
              <TabsTrigger value="ensaladas" className="rounded-full px-4 sm:px-6 py-2.5 text-sm data-[state=active]:bg-white data-[state=active]:text-[#1B1B1B] data-[state=inactive]:text-white/50 gap-2">
                <Sparkles className="h-4 w-4" /><span className="hidden sm:inline">Ensaladas &amp; Más</span><span className="sm:hidden">Más</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="parrilla"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{PARRILLA.map((it, i) => <MenuCard key={it.name} item={it} delay={i * 0.08} />)}</div></TabsContent>
            <TabsContent value="hamburguesas"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{HAMBURGUESAS.map((it, i) => <MenuCard key={it.name} item={it} delay={i * 0.08} />)}</div></TabsContent>
            <TabsContent value="ensaladas"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{ENSALADAS.map((it, i) => <MenuCard key={it.name} item={it} delay={i * 0.08} />)}</div></TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </section>
  );
}

function MenuCard({ item, delay }: { item: { name: string; description: string; price: string; image: string }; delay: number }) {
  return (
    <FadeIn delay={delay}>
      <Card className="overflow-hidden bg-white border-stone-100 hover:shadow-xl transition-all duration-300 group py-0 gap-0">
        <div className="h-52 relative overflow-hidden">
          <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-3 right-3 bg-[#E85D2C] text-white rounded-full px-3 py-1 text-sm font-bold shadow-sm">{item.price}</div>
        </div>
        <CardContent className="p-5 gap-2">
          <h3 className="font-serif font-bold text-[#1B1B1B] text-lg">{item.name}</h3>
          <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
        </CardContent>
      </Card>
    </FadeIn>
  );
}

/* ─── GALLERY ──────────────────────────────────────────── */
function Gallery() {
  return (
    <section id="galeria" className="py-20 sm:py-28 bg-[#1B1B1B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-[#F4A236] font-semibold text-sm tracking-widest uppercase mb-3">Nuestras Imágenes</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Galería</h2>
          <p className="text-white/40 max-w-2xl mx-auto">Un vistazo a nuestro espacio, nuestros platillos y la experiencia que te espera.</p>
        </FadeIn>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map((img, i) => (
            <FadeIn key={img.src} delay={i * 0.1}>
              <div className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer">
                <Image src={img.src} alt={img.alt} width={600} height={i % 2 === 0 ? 400 : 500} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E85D2C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"><p className="font-medium text-sm">{img.alt}</p></div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ──────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contacto" className="py-20 sm:py-28 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-[#E85D2C] font-semibold text-sm tracking-widest uppercase mb-3">Visítanos</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B] mb-4">Contáctanos</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Encuéntranos en Sosúa o haz tu reservación por WhatsApp.</p>
        </FadeIn>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <FadeIn>
            <div className="rounded-2xl overflow-hidden shadow-lg h-[350px] sm:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.1!2d-70.5126!3d19.7594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb1e33fddf07e4d%3A0xfafd7d48bcf15a74!2sNona's%20Grill%20%26%20Kitchen!5e0!3m2!1ses!2sdo!4v1710000000000!5m2!1ses!2sdo"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ubicación de Nona's Grill"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-6 h-full justify-center">
              {[
                { icon: MapPin, title: "Dirección", content: "C. Maria Montes 16, Sosúa 57000\nRepública Dominicana" },
                { icon: Phone, title: "Teléfono", content: "+1 809-571-1529", link: "tel:+18095711529" },
                { icon: Clock, title: "Horario", content: "Lunes a Domingo\n11:00 AM - 11:00 PM", badge: "Abierto ahora" },
              ].map((c) => (
                <Card key={c.title} className="bg-white border-stone-100 hover:border-[#E85D2C]/20 hover:shadow-md transition-all py-5 gap-0">
                  <CardContent className="flex items-start gap-4 px-6 py-0">
                    <div className="w-12 h-12 rounded-full bg-[#E85D2C]/10 flex items-center justify-center shrink-0">
                      <c.icon className="h-5 w-5 text-[#E85D2C]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-stone-900 mb-1">{c.title}</h3>
                      {c.link ? (
                        <a href={c.link} className="text-[#E85D2C] hover:underline font-medium text-sm">{c.content}</a>
                      ) : (
                        <p className="text-stone-500 text-sm whitespace-pre-line">{c.content}</p>
                      )}
                      {c.badge && <Badge variant="secondary" className="mt-2 bg-green-50 text-green-700 border border-green-200 text-xs">{c.badge}</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button asChild size="lg" className="w-full rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] h-14 text-base font-semibold gap-2 shadow-lg shadow-green-200">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" /> Escribir por WhatsApp</a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ───────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#1B1B1B] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo-grill.png" alt="Logo" width={40} height={40} className="rounded-full" />
              <div>
                <p className="font-serif font-bold text-lg">Nona&apos;s Grill</p>
                <p className="text-[#F4A236] text-xs tracking-wider uppercase">&amp; Kitchen</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">Donde el fuego conoce el sabor. Cortes premium, hamburguesas artesanales y cocina al fuego en Sosúa.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E85D2C]">Navegación</h4>
            <ul className="space-y-2.5">{NAV_LINKS.map((l) => <li key={l.href}><a href={l.href} className="text-white/40 hover:text-white transition-colors text-sm">{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E85D2C]">Menú</h4>
            <ul className="space-y-2.5">
              {["Parrilla", "Hamburguesas", "Ensaladas & Más"].map((m) => <li key={m}><a href="#menu" className="text-white/40 hover:text-white transition-colors text-sm">{m}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wider uppercase text-[#E85D2C]">Síguenos</h4>
            <div className="flex gap-3 mb-6">
              {["Facebook", "Instagram", "TikTok"].map((s) => (
                <div key={s} className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E85D2C] flex items-center justify-center transition-colors cursor-pointer"><span className="text-xs font-bold text-white/60">{s[0]}</span></div>
              ))}
            </div>
            <p className="text-white/40 text-sm"><Phone className="h-3.5 w-3.5 inline mr-1.5" />+1 809-571-1529</p>
          </div>
        </div>
        <Separator className="bg-white/10 my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-white/25 text-sm">
          <p>&copy; 2026 Nona&apos;s Grill &amp; Kitchen. Todos los derechos reservados.</p>
          <p>Sosúa, República Dominicana 🇩🇴</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── WHATSAPP BTN ─────────────────────────────────────── */
function WhatsAppBtn() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-green-300/50 hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300 animate-pulse-green" aria-label="WhatsApp">
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
    </a>
  );
}

/* ─── PAGE ─────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppBtn />
    </main>
  );
}
