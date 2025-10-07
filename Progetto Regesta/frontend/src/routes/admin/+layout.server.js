import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ cookies, url }) {
  // 1. Prima controlliamo se l'utente ha già un cookie di sessione valido.
  const userSession = cookies.get('user_session');

  if (userSession === 'admin') {
    // Se il cookie esiste ed è corretto, l'accesso è consentito.
    return;
  }

  // 2. Se non c'è un cookie, controlliamo se l'utente sta tentando di "accedere"
  //    tramite il parametro nell'URL.
  if (url.searchParams.get('user') === 'admin') {
    console.log("Accesso come admin rilevato, imposto il cookie di sessione.");
    
    // Impostiamo un cookie sicuro per le richieste future.
    cookies.set('user_session', 'admin', {
      path: '/',          // Il cookie è valido per tutto il sito
      httpOnly: true,     // Non accessibile da JavaScript nel browser (più sicuro)
      sameSite: 'strict', // Aiuta a prevenire attacchi CSRF
      maxAge: 60 * 60 * 24 // Scade dopo 24 ore
    });

    // L'accesso è consentito per questa richiesta.
    return;
  }

  // 3. Se l'utente non ha né un cookie valido né il parametro URL corretto,
  //    viene bloccato e reindirizzato.
  //    Usiamo un redirect 303 che cambia il metodo in GET, più appropriato.
  throw redirect(303, '/?error=unauthorized');
}

