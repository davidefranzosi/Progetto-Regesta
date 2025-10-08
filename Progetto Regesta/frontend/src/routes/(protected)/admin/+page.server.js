import { redirect, fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch, url }) {
	// Questo `load` ora ha solo il compito di caricare i dati
	try {
		const response = await fetch('http://localhost:3000/api/computers');
		if (!response.ok) {
			throw new Error(`Errore HTTP: ${response.status}`);
		}
		const computers = await response.json();

		// Legge i messaggi di successo/errore dall'URL per il pattern Post/Redirect/Get
		const successMessage = url.searchParams.get('success');
		const errorMessage = url.searchParams.get('error');

		return {
			computers,
			success: successMessage,
			error: errorMessage
		};
	} catch (err) {
		console.error("Errore nel caricare i dati dei computer:", err);
		return { computers: [], error: "Impossibile caricare i dati dal server." };
	}
}

/** @type {import('./$types').Actions} */
export const actions = {
	// --- AZIONE CREATE ---
	create: async ({ request }) => {
		const formData = await request.formData();

		// Estrae tutti i dati dal form
		const data = {
			type: formData.get('type'),
			brand: formData.get('brand'),
			model: formData.get('model'),
			specs: {
				cpu: formData.get('cpu'),
				ramGB: formData.get('ramGB'),
				storageGB: formData.get('storageGB')
			},
			// --- QUESTA È LA CORREZIONE ---
			// Legge 'price' e 'quantity' dal form e li converte in numeri.
			// Se sono vuoti o non validi, li imposta a 0.
			price: Number(formData.get('price')) || 0,
			quantity: Number(formData.get('quantity')) || 0
		};

		// Validazione di base
		if (!data.brand || !data.model || !data.type) {
			return fail(400, { error: 'Marca, modello e tipo sono obbligatori.' });
		}

		try {
			const response = await fetch('http://localhost:3000/api/computers', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(data)
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || 'Errore del server API.');
			}
			
		} catch (err) {
			console.error("Errore durante l'invio al backend:", err);
			throw redirect(303, `/admin?error=${encodeURIComponent(err.message)}`);
		}

		// Se tutto va a buon fine, reindirizza con un messaggio di successo
		throw redirect(303, '/admin?success=Computer aggiunto con successo!');
	},

	// --- AZIONE DELETE ---
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');

		if (!id) {
			return fail(400, { deleteError: 'ID del computer mancante.' });
		}

		try {
			const response = await fetch(`http://localhost:3000/api/computers/${id}`, {
				method: 'DELETE'
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || 'Errore del server API.');
			}
		} catch (err) {
			console.error("Errore durante l'eliminazione:", err);
			throw redirect(303, `/admin?error=${encodeURIComponent(err.message)}`);
		}
		
		throw redirect(303, '/admin?success=Computer eliminato con successo!');
	}
};

