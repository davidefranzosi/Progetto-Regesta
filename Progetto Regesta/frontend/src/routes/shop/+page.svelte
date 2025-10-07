<script>
  /** @type {import('./$types').PageData} */
  export let data;
</script>

<svelte:head>
  <title>Shop</title>
</svelte:head>

<div class="container">
  <div class="header">
    <h1>Shop Computer</h1>
    <a href="/" class="home-btn">🏠 Torna alla Home</a>
  </div>

  <div class="card">
    <h2>Prodotti Disponibili</h2>
    <p class="construction">Questa sezione è in costruzione. Presto potrai acquistare i nostri prodotti!</p>
    
    <!-- Esempio di come potresti mostrare i prodotti in futuro -->
    {#if data.computers && data.computers.length > 0}
      <div class="product-grid">
        {#each data.computers as computer (computer._id)}
          <div class="product-card">
            <h3>{computer.brand} {computer.model}</h3>
            <p>Tipo: {computer.type}</p>
            <p>Disponibili: {computer.quantity}</p>
            <button disabled>Acquista (Non attivo)</button>
          </div>
        {/each}
      </div>
    {:else}
      <p>Nessun prodotto disponibile nello shop al momento.</p>
    {/if}
  </div>
</div>

<style>
  .container { max-width: 1200px; margin: 2rem auto; padding: 1rem; font-family: sans-serif; }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  .home-btn {
    display: inline-block;
    padding: 0.6rem 1.2rem;
    background-color: #f0f0f0;
    color: #333;
    text-decoration: none;
    border-radius: 6px;
    font-weight: bold;
    border: 1px solid #ddd;
    transition: all 0.2s ease-in-out;
  }
  .home-btn:hover {
    background-color: #e9e9e9;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  }
  .card { background: #fdfdfd; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
  .construction {
    background-color: #fffbe6;
    border: 1px solid #ffe58f;
    padding: 1rem;
    border-radius: 6px;
    text-align: center;
    margin-bottom: 2rem;
  }
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-top: 1rem;
  }
  .product-card {
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 1rem;
    text-align: center;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  }
  .product-card h3 {
    margin-top: 0;
  }
  .product-card button {
    width: 100%;
    padding: 0.75rem;
    margin-top: 1rem;
    border: none;
    background-color: #ccc;
    color: #666;
    border-radius: 6px;
    cursor: not-allowed;
  }
</style>
