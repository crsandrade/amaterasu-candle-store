import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="hero" className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&q=80&w=1920")'
        }}
      >
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 text-center text-white max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-lg animate-in fade-in slide-in-from-bottom-6 duration-1000">
          A Chama Divina da <br className="hidden md:block" />
          <span className="italic text-brand-100">Luz</span> e do <span className="italic text-brand-100">Aroma</span>
        </h1>
        
        <p className="text-lg md:text-2xl mb-8 text-brand-100 max-w-2xl mx-auto font-light drop-shadow-md animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          Velas artesanais inspiradas na natureza e espiritualidade, 
          trazendo aconchego e bem-estar para o seu lar.
        </p>
        
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
          <Button size="lg" variant="secondary" className="font-serif tracking-wide">
            Conheça nossas velas
          </Button>
        </div>
      </div>
    </section>
  );
}
