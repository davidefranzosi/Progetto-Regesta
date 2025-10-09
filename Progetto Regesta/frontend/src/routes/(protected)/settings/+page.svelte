

<svelte:head>
    <title>Impostazioni</title>
</svelte:head>

<div class="settings-container">
    <h1>Impostazioni Account</h1>
    <p class="subtitle">Gestisci le informazioni del tuo profilo.</p>
    <div class="card">
        <p class="settings-container">Una volta effettuato il logout, dovrai accedere di nuovo per visualizzare le pagine protette.</p>
        <form method="POST" action="/logout">
            <button type="submit" class="logout-button">Effettua il Logout</button>
        </form>
    </div>
</div>

<style>
    .settings-container {
        max-width: 800px;
        margin: 2rem auto;
        padding: 1rem;
        font-family: sans-serif;
    }
    h1 {
        text-align: center;
        margin-bottom: 0.5rem;
    }
    .subtitle {
        text-align: center;
        color: #666;
        margin-bottom: 2.5rem;
    }
    .card {
        background: #ffffff;
        border-radius: 8px;
        padding: 1.5rem 2rem;
        margin-bottom: 2rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        border: 1px solid #e2e8f0;
    }
    .logout-button {
        display: inline-block;
        width: auto;
        padding: 0.75rem 1.5rem;
        border: none;
        background-color: #d9534f;
        color: white;
        font-size: 1rem;
        font-weight: bold;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.2s;
        text-align: center;
    }
    .logout-button:hover {
        background-color: #c9302c;
    }
</style>

