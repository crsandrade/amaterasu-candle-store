"use client";

import { useState } from "react";
import Image from "next/image";
import { products } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const categories = ["Todos", "Velas Aromáticas", "Velas Decoradas", "Velas Personalizadas"];

export function Products() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProducts = activeCategory === "Todos" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-20 bg-vignette-dark">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cta-primary font-medium tracking-wider uppercase text-sm block mb-2">
            Nossa Coleção
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-text-title font-bold mb-6">
            Ilumine seus momentos
          </h2>
          <p className="text-text-muted text-lg">
            Descubra nossa seleção exclusiva de velas artesanais, criadas para despertar sensações e harmonizar ambientes.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-cta-primary text-cta-text shadow-md transform scale-105"
                  : "bg-bg-primary text-text-muted hover:bg-white border border-bg-accent/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-bg-primary flex flex-col h-full">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              
              <CardHeader className="pb-2 text-center">
                <span className="text-xs text-cta-primary uppercase tracking-wide font-medium">
                  {product.category}
                </span>
                <CardTitle className="group-hover:text-cta-primary transition-colors mt-1">
                  {product.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-grow text-center">
                <p className="text-text-muted text-sm leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
              
              <CardFooter className="pt-0">
                <Button variant="outline" className="w-full group-hover:bg-bg-primary">
                  Ver Produto
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
