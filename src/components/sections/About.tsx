import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-vignette-light overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Content */}
          <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
            <Image
              src="https://images.unsplash.com/photo-1608155239568-7d84f8841445?auto=format&fit=crop&q=80&w=800"
              alt="Processo de criação de velas artesanais"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-text-title/40 to-transparent pointer-events-none" />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 order-1 md:order-2 space-y-6">
            <span className="text-cta-primary font-medium tracking-wider uppercase text-sm">
              Nossa Essência
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-text-title font-bold leading-tight">
              Artesanato com <span className="italic text-cta-primary">alma</span> e propósito
            </h2>
            
            <div className="space-y-4 text-text-muted text-lg leading-relaxed">
              <p>
                Cada vela Amaterasu é uma obra de arte única, derramada à mão em pequenos lotes 
                para garantir a máxima qualidade e atenção aos detalhes. Acreditamos que a luz 
                de uma vela tem o poder de transformar ambientes e estados de espírito.
              </p>
              <p>
                Utilizamos exclusivamente <strong>cera vegetal de coco e soja</strong>, pavios de algodão 
                sem chumbo e óleos essenciais puros. Nossa produção é sustentável, vegana e 
                livre de parafinas tóxicas, respeitando sua saúde e o planeta.
              </p>
              <p>
                Mais do que um objeto de decoração, nossas velas são um convite a uma 
                <strong>experiência sensorial</strong> profunda, conectando você à natureza e ao seu 
                próprio santuário interior.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="flex flex-col gap-2">
                <span className="font-serif text-3xl text-cta-primary font-bold">100%</span>
                <span className="text-sm text-text-muted uppercase tracking-wide">Cera Vegetal</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-serif text-3xl text-cta-primary font-bold">Handmade</span>
                <span className="text-sm text-text-muted uppercase tracking-wide">Feito com Amor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
