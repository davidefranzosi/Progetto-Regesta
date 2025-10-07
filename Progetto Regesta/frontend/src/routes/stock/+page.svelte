<script>
  /** @type {import('./$types').PageData} */
  export let data;
</script>

<svelte:head>
  <title>Stock Disponibile</title>
</svelte:head>

<div class="container">
  <div class="header">
    <a href="/" class="home-btn">🏠 Torna alla Home</a>
  </div>
  <h1>Stock Computer Disponibile</h1>
  <p>Questa è la lista di tutti i computer attualmente in magazzino.</p>
  {#if data.error}
    <p class="error">{data.error}</p>
  {:else if data.computers && data.computers.length > 0}
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Marca</th>
            <th>Modello</th>
            <th>CPU</th>
            <th>RAM (GB)</th>
            <th>Storage (GB)</th>
            <th>Stockpile</th>
          </tr>
        </thead>
        <tbody>
          {#each data.computers as computer (computer._id)}
            <tr>
              <td>{computer.type}</td>
              <td>{computer.brand}</td>
              <td>{computer.model}</td>
              <td>{computer.specs.cpu || 'N/A'}</td>
              <td>{computer.specs.ramGB || 'N/A'}</td>
              <td>{computer.specs.storageGB || 'N/A'}</td>
              <td>{computer.stockpile || 'N/A'}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {:else}
    <p>Nessun computer in stock al momento.</p>
  {/if}
</div>

<style>
  .container {
    max-width: 1000px;
    margin: 2rem auto;
    padding: 1rem;
    font-family: sans-serif;
  }
  .table-container {
    width: 100%;
    overflow-x: auto;
    border: 1px solid #ddd;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th, td {
    padding: 0.75rem 1rem;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }
  thead th {
    background-color: #f7f7f7;
    font-weight: bold;
  }
  tbody tr:last-child td {
      border-bottom: none;
  }
  tbody tr:hover {
    background-color: #f0f0f0;
  }
  .error {
    color: #d9534f;
    padding: 1rem;
    background-color: #f2dede;
    border: 1px solid #ebccd1;
    border-radius: 4px;
  }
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
</style>
