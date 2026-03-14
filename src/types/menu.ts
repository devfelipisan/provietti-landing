export type MenuKey =
  | "inicio"
  | "sobre"
  | "tratamentos"
  | "canal"
  | "proteses"
  | "facetas"
  | "clareamento"
  | "restauracoes"
  | "implante"
  | "botox"
  | "preenchimento"
  | "contato";

export interface MenuContent {
  title: string;
  subtitle?: string;
  body: string;
  benefits?: string[];
  cta?: { label: string; href: string };
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}
