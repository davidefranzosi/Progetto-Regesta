import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
    throw redirect(303, '/');
}

/** @type {import('./$types').Actions} */
export const actions = {
    default: ({ cookies }) => {
        cookies.set('session', '', {
            path: '/',
            expires: new Date(0),
        });

        throw redirect(303, '/login');
    },
};

    