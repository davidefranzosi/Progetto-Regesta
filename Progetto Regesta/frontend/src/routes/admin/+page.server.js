import { fail, redirect } from '@sveltejs/kit';

const API_BASE_URL = 'http://localhost:3000/api';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch, url }) {
  // Ora leggiamo anche un eventuale messaggio di successo dall'URL
  const success = url.searchParams.get('success');

  const response = await fetch(`${API_BASE_URL}/computers`);
  if (!response.ok) {
    return { computers: [], error: 'Impossibile caricare i dati dallo stock.' };
  }
  const computers = await response.json();
  return { computers, success };
}

/** @type {import('./$types').Actions} */
export const actions = {
  create: async ({ request, url }) => {
    const formData = await request.formData();
    const newComputer = {
      type: formData.get('type'),
      brand: formData.get('brand'),
      model: formData.get('model'),
      stockpile:formData.get('stockpile'),
      specs: {
        cpu: formData.get('cpu'),
        ramGB: Number(formData.get('ramGB')),
        storageGB: Number(formData.get('storageGB')),
      }
    };

    if (!newComputer.stockpile || newComputer.stockpile < 0) {
        return fail(400, { error: "La quantità deve essere un numero positivo." });
    }

    const response = await fetch(`${API_BASE_URL}/computers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComputer),
    });

    if (!response.ok) {
      return fail(400, { error: "Controlla i dati inseriti." });
    }
    
    url.searchParams.set('success', 'true');
    throw redirect(303, url);
  },
  delete: async ({ request, url }) => {
    const formData = await request.formData();
    const computerId = formData.get('id');
    if (!computerId) return fail(400, { deleteError: "ID mancante." });

    const response = await fetch(`${API_BASE_URL}/computers/${computerId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
      return fail(500, { deleteError: "Errore durante l'eliminazione." });
    }
    
    // Eseguiamo un redirect anche dopo l'eliminazione per coerenza.
    throw redirect(303, url);
  }
};

