/** @type {import('./$types').PageServerLoad} */
export async function load({ parent }) {
    // Eredita i dati (incluso l'oggetto 'user') dal layout genitore `(protected)/+layout.server.js`
    const parentData = await parent();
    
    // Restituisce i dati ereditati a questa pagina. 
    // Questo garantisce che `data.user` sia sempre disponibile e correttamente definito 
    // nel componente Svelte, risolvendo l'errore.
    return parentData;
}
