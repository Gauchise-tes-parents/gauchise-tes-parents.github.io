import { createHandler } from './handler.js';
const handle = createHandler();
export default { fetch: (request, env, ctx) => handle(request, env, ctx) };
// Compteur d'utilisation anonyme (objet durable, voir compteur.js et wrangler.toml)
export { Compteur } from './compteur.js';
