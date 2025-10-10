<script>
    /** @type {import('./$types').PageData} */
    export let data;
    /** @type {import('./$types').ActionData} */
    export let form;

    let selectedType = data.paymentMethod?.type || 'Bonifico Bancario';
</script>

<svelte:head>
    <title>Gestione Pagamenti - Stock and Buy</title>
</svelte:head>

<div class="payment-container">
    <h1>Gestione Finanziaria Aziendale</h1>
    
    <!-- Card per il Metodo di Pagamento -->
    <div class="card">
        <h2>Metodo di Pagamento Predefinito</h2>
        <form method="POST" action="?/updatePaymentMethod">
            <div class="form-group">
                <label for="type">Tipo di Pagamento</label>
                <select name="type" id="type" bind:value={selectedType}>
                    <option value="Bonifico Bancario">Bonifico Bancario</option>
                    <option value="Carta di Credito">Carta di Credito</option>
                </select>
            </div>

            {#if selectedType === 'Bonifico Bancario'}
                <div class="form-group">
                    <label for="iban">IBAN</label>
                    <input 
                        type="text" 
                        name="iban" 
                        id="iban" 
                        placeholder="IT60X0542811101000000123456" 
                        value={data.paymentMethod?.details?.iban || ''}
                        required
                    >
                </div>
            {:else if selectedType === 'Carta di Credito'}
                <div class="form-group">
                    <label for="cardNumber">Numero Carta</label>
                    <input 
                        type="text" 
                        name="cardNumber" 
                        id="cardNumber" 
                        placeholder="0000 0000 0000 0000"
                        value={data.paymentMethod?.details?.cardNumber || ''}
                        required
                    >
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="expiryDate">Scadenza (MM/AA)</label>
                        <input 
                            type="text" 
                            name="expiryDate" 
                            id="expiryDate" 
                            placeholder="12/28"
                            value={data.paymentMethod?.details?.expiryDate || ''}
                            required
                        >
                    </div>
                    <div class="form-group">
                        <label for="cvv">CVV</label>
                        <input 
                            type="text" 
                            name="cvv" 
                            id="cvv" 
                            placeholder="123"
                            value={data.paymentMethod?.details?.cvv || ''}
                            required
                        >
                    </div>
                </div>
            {/if}
            
            <button type="submit">Salva Metodo di Pagamento</button>

            {#if form?.success}
                <p class="success">{form.success}</p>
            {/if}
            {#if form?.error}
                <p class="error">{form.error}</p>
            {/if}
        </form>
    </div>

    <!-- NUOVA SEZIONE: Storico Acquisti -->
    <div class="card">
        <h2>Storico Acquisti</h2>
        {#if data.purchases && data.purchases.length > 0}
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Utente</th>
                            <th>Prodotto</th>
                            <th>Quantità</th>
                            <th>Fornitore</th>
                            <th>Prezzo Totale</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each data.purchases as purchase}
                            <tr>
                                <td>{new Date(purchase.createdAt).toLocaleDateString('it-IT')}</td>
                                <td>{purchase.user.username}</td>
                                <td>{purchase.computer.brand} {purchase.computer.model}</td>
                                <td>{purchase.quantity}</td>
                                <td>{purchase.providerName}</td>
                                <td>€{purchase.totalPrice.toFixed(2)}</td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        {:else if data.error}
             <p class="error">{data.error}</p>
        {:else}
            <p>Nessun acquisto registrato per questa azienda.</p>
        {/if}
    </div>
</div>

<style>
    .payment-container {
        max-width: 900px;
        margin: 2rem auto;
        padding: 1rem;
    }
    .card {
        background: #fff;
        padding: 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        margin-bottom: 2rem;
    }
    .form-row {
        display: flex;
        gap: 1rem;
    }
    .form-row .form-group {
        flex: 1;
    }
    .form-group {
        margin-bottom: 1.5rem;
    }
    label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: bold;
    }
    input, select {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-sizing: border-box;
        font-size: 1rem;
    }
    button {
        width: 100%;
        padding: 0.8rem;
        border: none;
        background-color: #8a2be2;
        color: white;
        font-size: 1rem;
        border-radius: 4px;
        cursor: pointer;
        transition: background-color 0.2s;
    }
    button:hover {
        background-color: #7324bb;
    }
    .success {
        color: green;
        margin-top: 1rem;
        text-align: center;
    }
    .error {
        color: red;
        margin-top: 1rem;
        text-align: center;
    }
    /* Stili per la tabella dello storico */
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
    }
    thead th {
        background-color: #f8f9fa;
    }
    tbody tr:hover {
        background-color: #f1f3f5;
    }
</style>

