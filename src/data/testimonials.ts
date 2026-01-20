export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mariana Costa",
    text: "A vela de Lavanda mudou a energia do meu quarto. Cheiro incrível e dura muito!",
    rating: 5
  },
  {
    id: "2",
    name: "Fernanda Oliveira",
    text: "Comprei para presentear e a embalagem é um show à parte. Super recomendo.",
    rating: 5
  },
  {
    id: "3",
    name: "Carlos Eduardo",
    text: "Qualidade impecável. O atendimento foi excelente e a entrega super rápida.",
    rating: 4
  },
  {
    id: "4",
    name: "Ana Clara",
    text: "As velas personalizadas ficaram perfeitas no meu casamento. Todos amaram!",
    rating: 5
  }
];
