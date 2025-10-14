import { fail } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    sendMessage: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const formData = await request.formData();
        const subject = formData.get('subject');
        const body = formData.get('body');

        if (!subject || !body) {
            return fail(400, { error: 'Oggetto e corpo del messaggio sono obbligatori.' });
        }

        try {
            //Richiamo della rotta dal Backend per inviare un messaggio all'amministratore
            const response = await fetch('http://localhost:3000/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ subject, body })
            });

            if (!response.ok) {
                const errorData = await response.json();
                return fail(response.status, { error: errorData.message });
            }

            return { success: 'Il tuo messaggio è stato inviato con successo!' };
        } catch (err) {
            return fail(500, { error: 'Impossibile contattare il server.' });
        }
    }
};
