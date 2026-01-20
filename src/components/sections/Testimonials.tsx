import { testimonials } from "@/data/testimonials";
import { Card, CardContent } from "@/components/ui/Card";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-bg-accent/20">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-text-title font-bold mb-4">
            O que dizem nossos clientes
          </h2>
          <div className="w-24 h-1 bg-cta-primary mx-auto rounded-full" />
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="min-w-[85vw] md:min-w-0 snap-center pl-1 first:pl-4 last:pr-4 md:pl-0"
            >
              <Card className="h-full bg-white border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-8 flex flex-col h-full items-center text-center relative">
                  <Quote className="w-8 h-8 text-bg-accent absolute top-6 left-6 rotate-180" />
                  
                  <div className="flex-grow flex items-center justify-center my-4">
                    <p className="text-text-muted italic leading-relaxed">
                      &quot;{testimonial.text}&quot;
                    </p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-stone-100 w-full">
                    <p className="font-serif font-bold text-text-title">
                      {testimonial.name}
                    </p>
                    <div className="flex justify-center gap-1 mt-1 text-cta-primary">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < testimonial.rating ? "text-cta-primary" : "text-stone-200"}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
