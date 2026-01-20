import Link from "next/link";
import { Instagram, Facebook, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-text-title text-brand-100 py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">Amaterasu</h3>
            <p className="text-sm leading-relaxed text-brand-200">
              Velas artesanais feitas com amor, intenção e luz. 
              Transforme seu ambiente em um santuário de paz.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#hero" className="hover:text-cta-primary transition-colors">Início</Link></li>
              <li><Link href="#about" className="hover:text-cta-primary transition-colors">Sobre Nós</Link></li>
              <li><Link href="#products" className="hover:text-cta-primary transition-colors">Produtos</Link></li>
              <li><Link href="#testimonials" className="hover:text-cta-primary transition-colors">Depoimentos</Link></li>
            </ul>
          </div>

          {/* Legal / Help */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Ajuda</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-cta-primary transition-colors">Envios e Entregas</Link></li>
              <li><Link href="#" className="hover:text-cta-primary transition-colors">Trocas e Devoluções</Link></li>
              <li><Link href="#" className="hover:text-cta-primary transition-colors">Cuidados com a Vela</Link></li>
              <li><Link href="#" className="hover:text-cta-primary transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Siga-nos</h4>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-cta-primary transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="hover:text-cta-primary transition-colors">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="hover:text-cta-primary transition-colors">
                <Mail className="w-5 h-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-text-body pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-300">
          <p>&copy; {new Date().getFullYear()} Amaterasu Store. Todos os direitos reservados.</p>
          <p>Feito com ❤️ e luz.</p>
        </div>
      </div>
    </footer>
  );
}
