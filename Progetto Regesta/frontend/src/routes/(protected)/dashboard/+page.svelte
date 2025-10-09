<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<svelte:head>
    <title>Dashboard</title>
</svelte:head>

<div class="dashboard-container">
    <!-- Aggiunto questo blocco #if per sicurezza. -->
    <!-- Controlla se 'data.user' esiste prima di provare a usarlo. -->
    {#if data.user}
        <h1>Benvenuto, {data.user.username}!</h1>
        <p>Questa è la tua dashboard. Da qui puoi navigare nelle sezioni principali del sito.</p>
    {:else}
        <h1>Benvenuto!</h1>
        <p>Caricamento dei dati utente in corso...</p>
    {/if}
    
    <div class="nav-links">
        <a href="/stock" class="nav-card">
            <h2>📦Visualizza Stock</h2>
            <p>Controlla l'inventario attuale dei computer disponibili.</p>
        </a>
        <a href="/shop" class="nav-card">
            <h2>🛒Vai allo Shop</h2>
            <p>Acquista nuovi computer per il tuo stock.</p>
        </a>
        <!-- Il controllo opzionale qui è già sicuro -->
        {#if data.user?.role === 'admin'}
            <a href="/admin" class="nav-card admin-card">
                <h2>⚙️Pannello Admin</h2>
                <p>Aggiungi, modifica o rimuovi computer dallo stock.</p>
            </a>
        {/if}
    </div>
</div>

<style>
    .dashboard-container {
        max-width: 900px;
        margin: 2rem auto;
        padding: 2rem;
        text-align: center;
    }
    h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }
    p {
        font-size: 1.2rem;
        color: #666;
        margin-bottom: 3rem;
    }
    .nav-links {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
    }
    .nav-card {
        display: block;
        background-color: #fff;
        padding: 2rem;
        border-radius: 8px;
        text-decoration: none;
        color: inherit;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        border: 1px solid #e2e8f0;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .nav-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 16px rgba(0,0,0,0.12);
    }
    .nav-card h2 {
        margin-top: 0;
        color: #8a2be2;
    }
    .nav-card p {
        font-size: 1rem;
        color: #555;
        margin-bottom: 0;
    }
    .admin-card h2 {
        color: #d9534f;
    }
</style>

