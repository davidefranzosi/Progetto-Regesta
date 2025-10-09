<script>
    /** @type {import('./$types').ActionData} */
    export let form;

    /** @type {import('$lib/types').Computer} */
    export let computer;

    /** @type {import('$lib/types').Provider[]} */
    export let providers = [];

    let quantity = 1;
    let priority = 'price';

    function calculateFinalPrice(basePrice, qty, provider) {
        const total = basePrice * qty;
        let bestDiscount = 0;
        
        
        for (const discount of provider.discounts) {
            if (total >= discount.threshold && discount.percentage > bestDiscount) {
                bestDiscount = discount.percentage;
            }
        }
        
        return total * (1 - bestDiscount / 100);
    }

    $: providerPrices = providers.map(p => ({
        provider: p,
        finalPrice: calculateFinalPrice(computer.price, quantity, p)
    }));
    
    $: bestDeal = (() => {
        if (providerPrices.length === 0) return null;

        if (priority === 'price') {
            return providerPrices.reduce((best, current) => 
                current.finalPrice < best.finalPrice ? current : best
            );
        } else { 
            return providerPrices.reduce((best, current) => 
                current.provider.deliveryTimeDays < best.provider.deliveryTimeDays ? current : best
            );
        }
    })();
</script>

<div class="card">
    <div class="card-header">
        <h3>{computer.brand} {computer.model}</h3>
        <span class="chip">{computer.type}</span>
    </div>
    <div class="card-body">
        <p><strong>Prezzo base:</strong> {computer.price.toFixed(2)} €</p>
        <p><strong>Specifiche:</strong> {computer.specs.cpu || 'N/D'}, {computer.specs.ramGB || 'N/D'}GB RAM, {computer.specs.storageGB || 'N/D'}GB</p>

        <hr>

        <div class="controls">
            <div class="form-group">
                <label for="quantity-{computer._id}">Quantità da Acquistare:</label>
                <input type="number" id="quantity-{computer._id}" bind:value={quantity} min="1">
            </div>
            <div class="form-group">
                <div>Priorità:</div>
                <div class="priority-toggle">
                    <button class:active={priority === 'price'} on:click={() => priority = 'price'}>€ Prezzo</button>
                    <button class:active={priority === 'delivery'} on:click={() => priority = 'delivery'}>🚚 Consegna</button>
                </div>
            </div>
        </div>

        <h4>Offerte Fornitori:</h4>
        <ul class="provider-list">
            {#each providerPrices as { provider, finalPrice } (provider._id)}
                <li class:highlight={bestDeal && provider._id === bestDeal.provider._id}>
                    <span>
                        <strong>{provider.name}</strong> - Consegna: {provider.deliveryTimeDays}gg
                    </span>
                    <span>
                        Prezzo Totale: <strong>{finalPrice.toFixed(2)} €</strong>
                    </span>
                </li>
            {/each}
        </ul>
    </div>
    <div class="card-footer">
        <form method="POST" action="?/purchase">
            <input type="hidden" name="computerId" value={computer._id}>
            <input type="hidden" name="quantity" value={quantity}>
            <button type="submit" class="buy-button">Acquista</button>
        </form>
    </div>
</div>

{#if form?.purchaseSuccess && form?.computerId === computer._id}
    <p class="success">{form.message}</p>
{/if}
{#if form?.purchaseError && form?.computerId === computer._id}
    <p class="error">{form.message}</p>
{/if}

<style>
    .card {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        display: flex;
        flex-direction: column;
    }
    .card-header, .card-body, .card-footer {
        padding: 1rem 1.5rem;
    }
    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #eee;
    }
    .card-body {
        flex-grow: 1;
    }
    h3, h4 {
        margin: 0;
    }
    .chip {
        background: #eee;
        padding: 0.25rem 0.5rem;
        border-radius: 12px;
        font-size: 0.8rem;
    }
    hr {
        border: none;
        border-top: 1px solid #eee;
        margin: 1rem 0;
    }
    .controls {
        display: flex;
        gap: 1.5rem;
        margin-bottom: 1.5rem;
        align-items: flex-end;
    }
    .form-group {
        flex: 1;
    }
    label {
        font-size: 0.9rem;
        font-weight: bold;
        display: block;
        margin-bottom: 0.5rem;
    }
    input[type="number"] {
        width: 100%;
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #ccc;
    }
    .priority-toggle {
        display: flex;
        border: 1px solid #ccc;
        border-radius: 4px;
        overflow: hidden;
    }
    .priority-toggle button {
        flex: 1;
        padding: 0.5rem;
        border: none;
        background: #f9f9f9;
        cursor: pointer;
    }
    .priority-toggle button.active {
        background: #8a2be2;
        color: white;
    }
    .provider-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }
    .provider-list li {
        display: flex;
        justify-content: space-between;
        padding: 0.75rem;
        border-radius: 4px;
        transition: background-color 0.2s;
    }
    .provider-list li.highlight {
        background-color: #e8dff5;
        border: 1px solid #8a2be2;
    }
    .card-footer {
        border-top: 1px solid #eee;
    }
    .buy-button {
        width: 100%;
        padding: 0.75rem;
        border: none;
        background: #28a745;
        color: white;
        font-size: 1rem;
        font-weight: bold;
        border-radius: 4px;
        cursor: pointer;
    }
    .success, .error {
        margin-top: 1rem;
        padding: 0.5rem;
        border-radius: 4px;
    }
    .success { color: #155724; background: #d4edda; }
    .error { color: #721c24; background: #f8d7da; }
</style>

