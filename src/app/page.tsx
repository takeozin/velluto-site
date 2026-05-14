import Image from "next/image";

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center justify-center text-center ${className}`}>
    <div className="relative border-2 border-velluto-brown rounded-[50%] p-8 md:p-12 border-dashed">
      <div className="absolute inset-2 border border-velluto-brown rounded-[50%] opacity-50"></div>
      <h1 className="font-serif text-4xl md:text-6xl tracking-widest text-velluto-brown uppercase">
        Velluto
      </h1>
      <p className="font-script text-xl md:text-2xl text-velluto-brown mt-[-10px]">
        Confectionery
      </p>
      <div className="flex justify-between items-center w-full mt-4 text-[10px] uppercase tracking-widest text-velluto-brown font-semibold">
        <span>Since</span>
        <span className="text-lg mx-2">•</span>
        <span>2026</span>
      </div>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background px-4 py-1 font-script text-lg text-velluto-brown italic whitespace-nowrap">
        Baked with love
      </div>
    </div>
  </div>
);

export default function Home() {
  const flavors = [
    { name: "Tradicional", desc: "Brigadeiro gourmet com biscoito artesanal.", price: "R$ 8,00" },
    { name: "Ninho com Nutella", desc: "Leite ninho cremoso com recheio de Nutella.", price: "R$ 10,00" },
    { name: "Churros", desc: "Doce de leite com canela e açúcar.", price: "R$ 9,00" },
    { name: "Pistache", desc: "Brigadeiro de pistache com pedaços crocantes.", price: "R$ 12,00" },
  ];

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header / Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-velluto-cream px-6 py-20 overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border-4 border-velluto-brown rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border-4 border-velluto-brown rounded-full"></div>
        </div>

        <Logo className="mb-16 z-10" />

        <div className="relative w-full max-w-5xl aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-velluto-blush">
          <Image
            src="/hero.png"
            alt="Velluto Palha Italiana Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-velluto-noir/60 to-transparent flex items-end p-8 md:p-16">
            <div className="text-white max-w-2xl">
              <h2 className="font-serif text-3xl md:text-5xl mb-4">A doçura que envolve seus sentidos.</h2>
              <p className="text-lg md:text-xl opacity-90 font-light">Artesanal, cremosa e feita com ingredientes selecionados para momentos inesquecíveis.</p>
            </div>
          </div>
        </div>
        
        <a href="#menu" className="mt-12 px-8 py-3 bg-velluto-brown text-velluto-cream rounded-full font-serif text-lg hover:bg-velluto-noir transition-all transform hover:scale-105 shadow-lg z-10">
          Ver Catálogo
        </a>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl text-velluto-brown mb-2 uppercase tracking-tighter">Nossos Sabores</h3>
            <div className="w-24 h-1 bg-velluto-blush mx-auto mb-4"></div>
            <p className="font-script text-2xl text-velluto-brown/80 italic">Uma seleção feita com amor</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flavors.map((flavor, i) => (
              <div key={i} className="group bg-velluto-cream p-8 rounded-xl border border-velluto-blush/30 hover:border-velluto-blush transition-all hover:shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-velluto-blush/10 rounded-bl-full group-hover:bg-velluto-blush/20 transition-all"></div>
                <h4 className="font-serif text-xl text-velluto-brown mb-3">{flavor.name}</h4>
                <p className="text-sm text-velluto-brown/70 mb-6 min-h-[40px]">{flavor.desc}</p>
                <div className="flex justify-between items-center border-t border-velluto-blush/30 pt-4">
                  <span className="font-bold text-velluto-brown">{flavor.price}</span>
                  <button className="text-xs uppercase tracking-widest font-bold text-velluto-brown hover:text-velluto-blush transition-colors">Pedir agora</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-velluto-blush/20 px-6 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden border-8 border-white shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <Image
              src="/about.png"
              alt="O Processo Velluto"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <span className="font-script text-3xl text-velluto-brown">Desde 2026</span>
            <h3 className="font-serif text-4xl md:text-5xl text-velluto-brown leading-tight">Tradição, afeto e o sabor real do chocolate.</h3>
            <p className="text-lg text-velluto-brown/80 leading-relaxed">
              A Velluto nasceu do desejo de elevar a palha italiana a um novo patamar de sofisticação. 
              Cada pedaço é o resultado de horas de dedicação, utilizando chocolate belga e biscoitos artesanais 
              preparados em nossa própria cozinha.
            </p>
            <p className="text-lg text-velluto-brown/80 leading-relaxed">
              Nossa missão é transformar cada entrega em um presente, cuidando de cada detalhe, 
              desde a seleção do cacau até a fita que fecha nossa embalagem.
            </p>
            <div className="mt-4 flex gap-4">
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-velluto-brown italic">"Feito à mão, com o coração."</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-velluto-brown text-velluto-cream py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="font-serif text-3xl tracking-widest uppercase mb-2">Velluto</h2>
            <p className="font-script text-xl opacity-80">Baked with love</p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h4 className="font-serif text-lg uppercase tracking-widest border-b border-velluto-blush/30 pb-2 mb-2">Contato</h4>
            <p className="text-sm opacity-80 italic">contato@velluto.com.br</p>
            <p className="text-sm opacity-80 italic">(11) 99999-9999</p>
            <p className="text-sm opacity-80 italic">São Paulo, Brasil</p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h4 className="font-serif text-lg uppercase tracking-widest border-b border-velluto-blush/30 pb-2 mb-2">Siga-nos</h4>
            <div className="flex gap-6">
              <a href="#" className="hover:text-velluto-blush transition-colors text-sm uppercase tracking-widest font-bold">Instagram</a>
              <a href="#" className="hover:text-velluto-blush transition-colors text-sm uppercase tracking-widest font-bold">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="mt-16 text-center text-[10px] uppercase tracking-[0.2em] opacity-40">
          © 2026 Velluto Confectionery - Todos os direitos reservados.
        </div>
      </footer>
    </main>
  );
}

