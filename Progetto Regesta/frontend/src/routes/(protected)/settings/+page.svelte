<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<svelte:head>
    <title>Impostazioni</title>
</svelte:head>

<div class="settings-container">
    <div class="card">
        <h2>Impostazioni Account</h2>
        <p>Ciao, <strong>{data.user?.username || 'utente'}</strong>!</p>
        <p>
            Sei sicuro di voler terminare la sessione? Cliccando il pulsante qui sotto, verrai disconnesso dal tuo account.
        </p>
        
        <!-- Questo form invia la richiesta alla rotta /logout che gestisce la disconnessione -->
        <form action="/logout" method="POST" class="logout-form">
            <button type="submit" class="logout-btn">
                Effettua il Logout
            </button>
        </form>
    </div>
</div>

<style>
    .settings-container {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding-top: 4rem;
    }
    .card {
        background: #fff;
        padding: 2.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 500px;
        text-align: center;
    }
    h2 {
        margin-bottom: 1rem;
        color: #333;
    }
    p {
        color: #666;
        line-height: 1.6;
        margin-bottom: 1.5rem;
    }
    .logout-form {
        margin-top: 2rem;
    }
    .logout-btn {
        width: 100%;
        padding: 0.8rem;
        border: none;
        background-color: #d9534f;
        color: white;
        font-size: 1rem;
        font-weight: bold;
        border-radius: 4px;
        cursor: pointer;
        transition: background-color 0.2s;
    }
    .logout-btn:hover {
        background-color: #c9302c;
    }
</style>

