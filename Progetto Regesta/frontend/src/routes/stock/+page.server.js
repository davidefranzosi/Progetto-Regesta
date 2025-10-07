const API_BASE_URL = 'http://localhost:3000/api';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
  console.log("Caricamento lista pubblica computer per /stock...");
  try {
    const response = await fetch(`${API_BASE_URL}/computers`);
    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }
    const computers = await response.json();
    return { computers };
  } catch (error) {
    console.error("Impossibile caricare i computer:", error);
    // In una pagina pubblica, è importante gestire l'errore con grazia
    return { computers: [], error: "Impossibile caricare lo stock al momento." };
  }
}
