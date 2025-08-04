
// Arquivo de dados das categorias com ícones minimalistas do Lucide React
import { 
  UtensilsCrossed, 
  Stethoscope, 
  GraduationCap, 
  Monitor, 
  Sparkles, 
  Wrench, 
  ShoppingBag, 
  Gamepad2 
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  icon: string;
  lucideIcon: any; // Componente do Lucide React
}

// Lista de categorias com ícones minimalistas
export const categories: Category[] = [
  {
    id: 'restaurantes',
    name: 'Restaurantes',
    icon: '🍽️',
    lucideIcon: UtensilsCrossed
  },
  {
    id: 'saude',
    name: 'Saúde',
    icon: '🏥',
    lucideIcon: Stethoscope
  },
  {
    id: 'educacao',
    name: 'Educação',
    icon: '📚',
    lucideIcon: GraduationCap
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia',
    icon: '💻',
    lucideIcon: Monitor
  },
  {
    id: 'beleza',
    name: 'Beleza',
    icon: '💄',
    lucideIcon: Sparkles
  },
  {
    id: 'servicos',
    name: 'Serviços',
    icon: '🔧',
    lucideIcon: Wrench
  },
  {
    id: 'comercio',
    name: 'Comércio',
    icon: '🛒',
    lucideIcon: ShoppingBag
  },
  {
    id: 'lazer',
    name: 'Lazer',
    icon: '🎮',
    lucideIcon: Gamepad2
  }
];
