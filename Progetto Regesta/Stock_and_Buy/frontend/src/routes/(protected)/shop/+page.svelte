<script>
    export let data;
    export let form;

    import { page } from '$app/stores';
    import ProductCard from '$lib/components/ProductCard.svelte';
    
    $: purchaseSuccess = $page.url.searchParams.get('purchase') === 'success';

    let priority = 'price';
</script>

<svelte:head>
    <title>Shop</title>
</svelte:head>

<div class="container">
    <h1 class="big_header">Shop - Acquista Nuovi Computer</h1>
    {#if purchaseSuccess}
        <div class="toast success">
            Acquisto completato! Lo stock è stato aggiornato con successo.
        </div>
    {/if}
    {#if form?.error}
        <div class="toast error">{form.error}</div>
    {/if}

    <div class="product-grid">
        {#if data.computers.length > 0}
            {#each data.computers as computer (computer._id)}
                <ProductCard {computer} providers={data.providers} {priority} />
            {/each}
        {:else}
            <p>Nessun computer disponibile. Aggiungine uno dal pannello di amministrazione.</p>
        {/if}
    </div>
</div>


<!-- CSS -->
<style>
    .container { max-width: 1200px; margin: 0 auto; padding: 1rem; font-family: sans-serif; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem; }
    .toast { padding: 1rem; margin-bottom: 1.5rem; border-radius: 4px; }
    .toast.success { background: #e6ffed; color: #2b643a; border: 1px solid #5cb85c; }
    .toast.error { background: #fdecea; color: #a94442; border: 1px solid #d9534f; }
    .big_header {
        color: #5d17f3;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
    }
</style>

