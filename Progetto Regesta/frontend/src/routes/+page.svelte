<svelte:head>
  <title>Home - Gestione PC</title>
</svelte:head>

<div class="container">
  <h1>Piattaforma di Gestione PC</h1>
  <p>Scegli un'opzione per iniziare a navigare nell'applicazione.</p>

  <div class="button-container">
    <a href="/stock" class="button secondary">
      💻 Visualizza Stock
    </a>
    <a href="/admin?user=admin" class="button secondary">
      🛠️ Pannello Admin
    </a>
    <a href="/shop" class="button primary">
      🛒 Vai allo Shop
    </a>
  </div>
</div>

<style>
  .container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    height: 80vh;
    font-family: sans-serif;
  }

  h1 {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 2.5rem;
  }

  .button-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
  }

  .button {
    display: inline-block;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    font-weight: bold;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.2s ease-in-out;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border: 1px solid transparent;
    width: 250px; /* Larghezza fissa per allineamento */
  }

  .button.primary {
    background-color: #8a2be2;
    color: white;
  }
  
  .button.primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
    background-color: #7b26c9;
  }

  .button.secondary {
    background-color: #f0f0f0;
    color: #333;
    border-color: #ddd;
  }

  .button.secondary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.1);
    background-color: #e9e9e9;
  }
</style>

    