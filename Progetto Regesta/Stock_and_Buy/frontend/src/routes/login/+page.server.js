import { fail, redirect } from '@sveltejs/kit';

export const actions = {
    default: async ({ cookies, request }) => {
        //Ottiene i dati dal form
        const data = await request.formData();
        const username = data.get('username');
        const password = data.get('password');

        if (!username || !password) {
            return fail(400, { error: 'Username e password sono obbligatori.' });
        }

        try {
            //Richiama la rotta dal Backend
            const response = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const responseData = await response.json();

            if (!response.ok) {
                console.error('Errore dal backend:', responseData.message);
                return fail(response.status, { error: responseData.message || 'Credenziali non valide.' });
            }

            // Imposta il cookie di sessione
            cookies.set('session', responseData.token, {
                path: '/',
                httpOnly: true,
                sameSite: 'strict',
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24 * 7, // 1 settimana
            });

        } catch (err) {
            // Questo blocco cattura errori di rete (es. backend non attivo)
            console.error("ERRORE CRITICO: Impossibile contattare il backend.", err.message);
            return fail(500, { error: 'Non è stato possibile contattare il server. Assicurati che il backend sia in esecuzione.' });
        }

        // Se tutto va a buon fine, reindirizza alla dashboard
        throw redirect(303, '/dashboard');
    }
};

