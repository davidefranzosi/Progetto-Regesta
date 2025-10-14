import { fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    try {
        //Richiamo della rotta dal backend per recuperare tutti i messaggi
        const response = await fetch('http://localhost:3000/api/messages', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Impossibile caricare i messaggi.');
        
        const messages = await response.json();
        return { messages };
    } catch (err) {
        return { messages: [], error: err.message };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    markAsRead: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const formData = await request.formData();
        const messageId = formData.get('messageId');

        try {
            //Richiamo rotta dal Backend per segnare i messaggi come letti
            await fetch(`http://localhost:3000/api/messages/${messageId}/read`, {
                method: 'PATCH',
                headers: { 'Authorization': `Bearer ${token}` }
            });
        } catch (err) {
            return fail(500, { error: 'Impossibile aggiornare il messaggio.' });
        }
    }
};
