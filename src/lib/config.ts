/**
 * Configuração de contactos da ALTIVE.
 *
 * ATENÇÃO: o número e o e-mail abaixo são PROVISÓRIOS (fictícios).
 * Substituir pelos reais antes de publicar, de preferência através de
 * variáveis de ambiente no momento do build:
 *   NEXT_PUBLIC_WHATSAPP=3519XXXXXXXX
 *   NEXT_PUBLIC_EMAIL=ola@altive.pt
 */
export const WHATSAPP_NUMERO = process.env.NEXT_PUBLIC_WHATSAPP ?? "351910000000";
export const EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? "ola@altive.pt";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://altive.pt";

/** Prefixo quando o site é servido num subcaminho (ex.: GitHub Pages em /altive-site). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Para URLs que o Next não prefixa sozinho (img, iframe). */
export const comBase = (caminho: string) => `${BASE_PATH}${caminho}`;

export const CONTACTOS_PROVISORIOS = !process.env.NEXT_PUBLIC_WHATSAPP;

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
