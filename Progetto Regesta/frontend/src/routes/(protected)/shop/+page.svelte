<script>
    export let data;
    export let form;

    // Importa i componenti e store necessari
    import { page } from '$app/stores';
    import ProductCard from '$lib/components/ProductCard.svelte';
    
    // Controlla se l'acquisto è andato a buon fine dall'URL
    $: purchaseSuccess = $page.url.searchParams.get('purchase') === 'success';

    // Stato per la priorità del filtro, con 'price' come default
    let priority = 'price';
</script>

<svelte:head>
    <title>Shop</title>
</svelte:head>

<div class="container">
    <h1 class="big_header">Shop - Acquista Nuovi Computer</h1>

    <!-- Controlli per il filtro -->
    <div class="filter-controls">
        <span class="filter-label">Priorità:</span>
        <div class="radio-group">
            <label>
                <input type="radio" bind:group={priority} value="price">
                <span>Prezzo Migliore</span>
            </label>
            <label>
                <input type="radio" bind:group={priority} value="time">
                <span>Consegna Rapida</span>
            </label>
        </div>
    </div>

    <!-- Messaggi di feedback per l'utente -->
    {#if purchaseSuccess}
        <div class="toast success">
            Acquisto completato! Lo stock è stato aggiornato con successo.
        </div>
    {/if}
    {#if form?.error}
        <div class="toast error">{form.error}</div>
    {/if}

    <!-- Griglia dei prodotti -->
    <div class="product-grid">
        {#if data.computers.length > 0}
            {#each data.computers as computer (computer._id)}
                <!-- Passa la priorità selezionata a ogni card -->
                <ProductCard {computer} providers={data.providers} {priority} />
            {/each}
        {:else}
            <p>Nessun computer disponibile. Aggiungine uno dal pannello di amministrazione.</p>
        {/if}
    </div>
</div>

<style>
    .container { max-width: 1200px; margin: 0 auto; padding: 1rem; font-family: sans-serif; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem; }
    .toast { padding: 1rem; margin-bottom: 1.5rem; border-radius: 4px; }
    .toast.success { background: #e6ffed; color: #2b643a; border: 1px solid #5cb85c; }
    .toast.error { background: #fdecea; color: #a94442; border: 1px solid #d9534f; }


    /* Stili per i filtri */
    .filter-controls {
        background-color: #f9f9f9;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 2rem;
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    .filter-label {
        font-weight: bold;
    }
    .radio-group {
        display: flex;
        gap: 1rem;
    }
    .radio-group label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
        padding: 0.5rem 1rem;
        border: 1px solid #ddd;
        border-radius: 20px;
        transition: all 0.2s;
    }
    .radio-group input[type="radio"] {
        display: none; /* Nasconde il radio button di default */
    }
    .radio-group input[type="radio"]:checked + span {
        font-weight: bold;
    }
    .radio-group label:has(input:checked) {
        background-color: #8a2be2;
        color: white;
        border-color: #7324bb;
    }
    .big_header {
        color: #5d17f3;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
    }
</style>

