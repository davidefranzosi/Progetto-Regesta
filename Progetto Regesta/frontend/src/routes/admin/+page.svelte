<script>
  /** @type {import('./$types').PageData} */
  export let data;

  /** @type {import('./$types').ActionData} */
  export let form;
</script>

<svelte:head>
  <title>Pannello Admin</title>
</svelte:head>

<div class="container">
  <div class="header">
    <h1>Pannello Admin</h1>
    <a href="/" class="home-btn">🏠 Torna alla Home</a>
  </div>

  <section class="card">
    <h2>Aggiungi un Nuovo Computer</h2>
    <!-- ... il resto del form rimane invariato ... -->
    <form method="POST" action="?/create">
      <div class="form-grid">
        <div class="form-group">
          <label for="type">Tipo</label>
          <select name="type" id="type" required>
            <option value="Laptop">Laptop</option>
            <option value="Desktop">Desktop</option>
            <option value="Server">Server</option>
          </select>
        </div>
        <div class="form-group">
          <label for="brand">Marca</label>
          <input type="text" name="brand" id="brand" required placeholder="Es. Apple">
        </div>
        <div class="form-group">
          <label for="model">Modello</label>
          <input type="text" name="model" id="model" required placeholder="Es. MacBook Pro">
        </div>
        <div class="form-group">
          <label for="cpu">CPU</label>
          <input type="text" name="cpu" id="cpu" placeholder="Es. M1 Pro">
        </div>
        <div class="form-group">
          <label for="ramGB">RAM (GB)</label>
          <input type="number" name="ramGB" id="ramGB" min="0" placeholder="Es. 16">
        </div>
        <div class="form-group">
          <label for="storageGB">Archiviazione (GB)</label>
          <input type="number" name="storageGB" id="storageGB" min="0" placeholder="Es. 512">
        </div>
        <div class="form-group">
          <label for="quantity">Quantità</label>
          <input type="number" name="stockpile" id="stockpile" required min="1" value="1">
        </div>
      </div>
      <button type="submit">Aggiungi Computer</button>
      
      {#if form?.error}
        <p class="error">{form.error}</p>
      {/if}
      
      {#if data.success}
        <p class="success">Operazione completata con successo!</p>
      {/if}
    </form>
  </section>

  <section class="card">
    <h2>Stock Attuale</h2>
    <!-- ... il resto della tabella rimane invariato ... -->
    {#if form?.deleteError}
      <p class="error">{form.deleteError}</p>
    {/if}
    {#if data.computers && data.computers.length > 0}
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Marca</th>
              <th>Modello</th>
              <th>Quantità</th>
              <th>Azioni</th>
            </tr>
          </thead>
          <tbody>
            {#each data.computers as computer (computer._id)}
              <tr>
                <td>{computer.type}</td>
                <td>{computer.brand}</td>
                <td>{computer.model}</td>
                <td>{computer.stockpile}</td>
                <td>
                  <form method="POST" action="?/delete" class="delete-form">
                    <input type="hidden" name="id" value={computer._id} />
                    <button type="submit" class="delete-btn" aria-label="Elimina {computer.brand} {computer.model}">
                      Elimina
                    </button>
                  </form>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {:else}
       <p>Lo stock è vuoto. Aggiungi un computer per iniziare.</p>
    {/if}
  </section>
</div>

<style>
  .container { max-width: 1000px; margin: 2rem auto; padding: 1rem; font-family: sans-serif; }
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
  .card { background: #fdfdfd; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
  .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
  .form-group { display: flex; flex-direction: column; }
  label { margin-bottom: 0.5rem; font-weight: bold; color: #333; }
  input, select { padding: 0.75rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem; }
  button { padding: 0.75rem 1.5rem; border: none; background-color: #8a2be2; color: white; font-size: 1rem; border-radius: 4px; cursor: pointer; transition: background-color 0.2s; }
  button:hover { background-color: #7324bb; }
  .table-container { width: 100%; overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
  th, td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #ddd; vertical-align: middle; }
  thead th { background-color: #f2f2f2; font-weight: bold; }
  tbody tr:hover { background-color: #f9f9f9; }
  .delete-form { margin: 0; }
  .delete-btn { background-color: #d9534f; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 4px; font-size: 0.9rem; }
  .delete-btn:hover { background-color: #c9302c; }
  .error { color: #d9534f; margin-top: 1rem; }
  .success { color: #5cb85c; margin-top: 1rem; }
</style>

