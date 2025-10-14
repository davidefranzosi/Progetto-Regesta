<script>
  /** @type {import('./$types').PageData} */
  export let data;
  /** @type {import('./$types').ActionData} */
  export let form;
</script>

<svelte:head>
  <title>Pannello Admin</title>
</svelte:head>
<!-- Sezione creazione computer -->
<div class="container">
  <header class="page-header">
    <h1 class="big_header">Pannello di Amministrazione</h1>
  </header>

  <section class="card">
    <h2>Aggiungi un Nuovo Computer</h2>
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
          <input type="number" name="ramGB" id="ramGB" placeholder="Es. 16" min="0">
        </div>
        <div class="form-group">
          <label for="storageGB">Archiviazione (GB)</label>
          <input type="number" name="storageGB" id="storageGB" placeholder="Es. 512" min="0">
        </div>
        <div class="form-group">
          <label for="price">Prezzo (€)</label>
          <input type="number" name="price" id="price" required placeholder="Es. 1299" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label for="quantity">Quantità</label>
          <input type="number" name="quantity" id="quantity" required placeholder="Es. 10" min="0">
        </div>
      </div>
      <button type="submit" class="button-primary">Aggiungi Computer</button>
      {#if form?.createError}
                <p class="error">{form.message}</p>
      {/if}
    </form>
  </section>

  <!--Sezione dello stock-->
  <section class="card">
    <h2>Stock Attuale</h2>
    {#if data.error}
      <p class="error">{data.error}</p>
    {/if}
    {#if data.success}
        <p class="success">{data.success}</p>
    {/if}

    {#if data.computers && data.computers.length > 0}
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Marca</th>
              <th>Modello</th>
              <th>CPU</th>
              <th>Prezzo</th>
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
                <td>{computer.specs.cpu || 'N/A'}</td>
                <td>€{computer.price.toFixed(2)}</td>
                <td>{computer.quantity}</td>
                <td>
                  <form method="POST" action="?/delete" class="delete-form">
                    <input type="hidden" name="id" value={computer._id} />
                    <button type="submit" class="delete-btn" aria-label="Elimina">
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

<!-- CSS -->
<style>
  .container {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 1rem;
    font-family: sans-serif;
  }
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  .card {
    background: #fff;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }
  .form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
  .form-group {
    display: flex;
    flex-direction: column;
  }
  label {
    margin-bottom: 0.5rem;
    font-weight: bold;
    color: #333;
  }
  input, select {
    padding: 0.75rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1rem;
  }
  .button-primary {
    padding: 0.75rem 1.5rem;
    border: none;
    background-color: #8a2be2;
    color: white;
    font-size: 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  .button-primary:hover {
    background-color: #7324bb;
  }
  .table-container {
    width: 100%;
    overflow-x: auto;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
  }
  th, td {
    padding: 0.75rem 1rem;
    text-align: left;
    border-bottom: 1px solid #ddd;
    vertical-align: middle;
  }
  thead th {
    background-color: #f2f2f2;
    font-weight: bold;
  }
  tbody tr:hover {
    background-color: #f9f9f9;
  }
  .delete-form {
    margin: 0;
  }
  .delete-btn {
    background-color: #e53e3e;
    color: white;
    border: none;
    padding: 0.4rem 0.8rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }
  .delete-btn:hover {
    background-color: #c53030;
  }
  .error { color: #e53e3e; margin-top: 1rem; }
  .success { color: #38a169; margin-top: 1rem; }
  .big_header {
    color: #5d17f3;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
</style>

