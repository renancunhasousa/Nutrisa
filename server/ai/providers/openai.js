// Provedor OpenAI para chamadas à API Chat Completions (ex: gpt-6-luna).
import { convertGeminiPayloadToOpenAi, formatOpenAiResponseToGemini } from './openAiCompatible.js';

const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
const TIMEOUT_MS = 40_000;

/**
 * Executa requisição para a API da OpenAI.
 *
 * @param {string} model - Identificador do modelo OpenAI (padrão 'gpt-6-luna')
 * @param {object} payload - Objeto com contents, systemInstruction e generationConfig
 * @param {{ env?: object, fetchImpl?: typeof fetch }} options
 * @returns {Promise<Response>}
 */
export async function callOpenAiApi(model = 'gpt-6-luna', payload, { env = process.env, fetchImpl = fetch } = {}) {
  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) {
    throw Object.assign(new Error('Configure OPENAI_API_KEY no servidor.'), { status: 503 });
  }

  // Modelos modernos/reasoning da OpenAI (ex: gpt-6-luna, gpt-5, série o) exigem
  // max_completion_tokens no lugar de max_tokens e rejeitam temperature != 1.
  const requestBody = convertGeminiPayloadToOpenAi(payload, model, {
    useMaxCompletionTokens: true,
    omitTemperature: /^(gpt-[56]|o\d)/i.test(model),
  });

  return fetchImpl(OPENAI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

export { formatOpenAiResponseToGemini };
