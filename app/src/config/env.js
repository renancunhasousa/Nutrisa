/**
 * VariÃ¡veis de ambiente pÃºblicas do frontend (prefixo VITE_).
 * Importe daqui para evitar acesso direto a `import.meta.env` espalhado.
 * Valores sem default explÃ­cito podem ser undefined â€” verifique antes de usar.
 */
const env = import.meta.env || {};

/** URL base do projeto Supabase */
export const SUPABASE_URL = env.VITE_SUPABASE_URL || '';

/** Chave anÃ´nima do Supabase (somente leitura pÃºblica) */
export const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY || '';

/** ID do calendÃ¡rio Google a ser consultado (default: 'primary') */
export const GOOGLE_CALENDAR_ID = env.VITE_GOOGLE_CALENDAR_ID || 'primary';

/** Client ID OAuth do Google (para login do Google Calendar) */
export const GOOGLE_CLIENT_ID = env.VITE_GOOGLE_CLIENT_ID || '';

/** Webhook do n8n que envia mensagens de texto pela instÃ¢ncia WhatsApp da NutrIsa */
export const WHATSAPP_SEND_WEBHOOK_URL = env.VITE_N8N_WHATSAPP_SEND_URL
  || 'https://n8n.rvps.cloud/webhook/nutrisa-whatsapp-send';
