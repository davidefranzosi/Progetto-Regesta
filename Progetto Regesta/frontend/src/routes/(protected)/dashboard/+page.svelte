<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<svelte:head>
    <title>Dashboard</title>
</svelte:head>

<div class="container">
    <h1>Benvenuto, {data.user.username}!</h1>
    <p>Usa i link qui sotto per navigare nell'applicazione.</p>

    <div class="nav-grid">
        <a href="/shop" class="card">
            <h2>🛒 Shop</h2>
            <p>Visualizza i prodotti disponibili e acquista nuovi computer.</p>
        </a>
        <a href="/stock" class="card">
            <h2>📦 Stock</h2>
            <p>Consulta l'inventario completo di tutti i computer.</p>
        </a>
        
        {#if data.user.role === 'admin'}
            <a href="/admin" class="card admin-card">
                <h2>⚙️ Pannello Admin</h2>
                <p>Aggiungi o rimuovi computer dallo stock.</p>
            </a>
        {/if}
    </div>
</div>

<style>
    .container {
        max-width: 900px;
        margin: 3rem auto;
        padding: 2rem;
        text-align: center;
        font-family: sans-serif;
    }
    h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
    }
    p {
        font-size: 1.2rem;
        color: #555;
        margin-bottom: 3rem;
    }
    .nav-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }
    .card {
        display: block;
        background: white;
        padding: 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        text-align: left;
        text-decoration: none;
        color: inherit;
        transition: transform 0.2s, box-shadow 0.2s;
    }
    .card:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 16px rgba(0,0,0,0.12);
    }
    .card h2 {
        margin-top: 0;
        color: #8a2be2;
    }
    .card.admin-card h2 {
        color: #e53e3e;
    }
</style>
