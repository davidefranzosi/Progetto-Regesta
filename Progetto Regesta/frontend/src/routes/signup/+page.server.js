import { fail } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        const signupData = Object.fromEntries(formData);

        try {
            const response = await fetch('http://localhost:3000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(signupData)
            });

            const result = await response.json();

            // CORREZIONE: Gestisce i nuovi messaggi di errore specifici dal backend
            if (!response.ok) {
                return fail(response.status, { error: result.message || 'Errore sconosciuto durante la registrazione.' });
            }

            // Se la registrazione ha successo, mostra un messaggio di conferma
            return { success: true };
            
        } catch (err) {
            console.error("Errore di connessione durante la registrazione:", err);
            return fail(500, { error: 'Impossibile contattare il server di registrazione.' });
        }
    }
};

