import { fail } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    default: async ({ request }) => {
        const data = await request.formData();
        const username = data.get('username');
        const password = data.get('password');
        const adminSecret = data.get('adminSecret'); // Codice per diventare admin

        const payload = { username, password, adminSecret };

        const response = await fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const result = await response.json();
            return fail(400, { error: result.message || 'Errore durante la registrazione.' });
        }

        return { success: true };
    }
};
