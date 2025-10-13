import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '$env/static/private';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
    console.log('\n--- ESECUZIONE HOOKS.SERVER.JS ---');
    const token = event.cookies.get('session');

    if (token) {
        console.log('Token trovato nel cookie: Sì');
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            event.locals.user = decoded.user;
            console.log('Token decodificato con successo:', event.locals.user);
        } catch (err) {
            console.error('!!! Token non valido, errore durante la verifica:', err.name);
            event.locals.user = null;
        }
    } else {
        console.log('Token trovato nel cookie: No');
        event.locals.user = null;
    }
    console.log('Valore finale di event.locals.user:', event.locals.user);
    console.log('--- FINE HOOKS ---');

    return resolve(event);
}