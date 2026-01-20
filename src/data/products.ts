export interface Product {
  id: string;
  title: string;
  description: string;
  category: "Velas Aromáticas" | "Velas Decoradas" | "Velas Personalizadas";
  image: string;
  price: number;
}

export const products: Product[] = [
  {
    id: "1",
    title: "Lavanda & Ametista",
    description: "Calma e serenidade com óleo essencial de lavanda francesa e cristais de ametista.",
    category: "Velas Aromáticas",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800",
    price: 89.90
  },
  {
    id: "2",
    title: "Baunilha Dourada",
    description: "Aroma doce e acolhedor de baunilha com flocos de ouro comestível.",
    category: "Velas Aromáticas",
    image: "https://images.unsplash.com/photo-1572048572872-2394404cf1f3?auto=format&fit=crop&q=80&w=800",
    price: 79.90
  },
  {
    id: "3",
    title: "Escultura Flora",
    description: "Vela decorativa moldada à mão com formatos orgânicos de flores.",
    category: "Velas Decoradas",
    image: "https://images.unsplash.com/photo-1602168431602-9b63484f2229?auto=format&fit=crop&q=80&w=800",
    price: 120.00
  },
  {
    id: "4",
    title: "Pilar Rústico",
    description: "Vela alta com textura rústica e cera de abelha pura.",
    category: "Velas Decoradas",
    image: "https://images.unsplash.com/photo-1570823333330-81df571168f2?auto=format&fit=crop&q=80&w=800",
    price: 65.50
  },
  {
    id: "5",
    title: "Lembrança de Casamento",
    description: "Mini velas personalizadas com aroma e rótulo à sua escolha.",
    category: "Velas Personalizadas",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=800",
    price: 25.00
  },
  {
    id: "6",
    title: "Kit Ritual Lunar",
    description: "Conjunto personalizado para rituais de lua cheia com ervas e cristais.",
    category: "Velas Personalizadas",
    image: "https://images.unsplash.com/photo-1598535313988-7253503259e8?auto=format&fit=crop&q=80&w=800",
    price: 150.00
  }
];
