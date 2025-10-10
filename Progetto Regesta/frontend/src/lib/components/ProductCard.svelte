<script>
    /** @type {import('./$types').PageData['computers'][0]} */
    export let computer;

    /** @type {import('./$types').PageData['providers']} */
    export let providers;

    /** @type {'price' | 'delivery'} */
    export let priority = 'price';

    let quantity = 1;
    let selectedProviderId = null;

    // Funzione per calcolare il prezzo finale applicando gli sconti
    function calculateFinalPrice(basePrice, qty, provider) {
        const total = basePrice * qty;
        // Ordina gli sconti dal più alto al più basso per applicare il migliore
        const sortedDiscounts = (provider.discounts || []).sort((a, b) => b.threshold - a.threshold);
        for (const discount of sortedDiscounts) {
            if (total >= discount.threshold) {
                return total * (1 - discount.percentage / 100);
            }
        }
        return total;
    }

    // Calcoli reattivi che si aggiornano quando 'quantity' o 'priority' cambiano
    $: providerOffers = providers.map(p => ({
        provider: p,
        finalPrice: calculateFinalPrice(computer.price, quantity, p)
    }));

    $: bestDeal = priority === 'price'
        ? providerOffers.reduce((best, current) => current.finalPrice < best.finalPrice ? current : best, { finalPrice: Infinity, provider: null })
        : providerOffers.reduce((best, current) => current.provider.deliveryTimeDays < best.provider.deliveryTimeDays ? current : best, { provider: { deliveryTimeDays: Infinity }, finalPrice: 0 });

    // Imposta il provider preselezionato quando cambia la migliore offerta
    $: if (bestDeal.provider) {
        selectedProviderId = bestDeal.provider.name;
    }
</script>

<div class="card">
    <div class="card-header">
        <h3>{computer.brand} {computer.model}</h3>
        <span class="chip">{computer.type}</span>
    </div>
    <div class="card-body">
        <p><strong>Prezzo base:</strong> €{computer.price.toFixed(2)}</p>
        <p><strong>Quantità in stock:</strong> {computer.quantity}</p>
        <div class="specs">
            <span>CPU: {computer.specs.cpu || 'N/A'}</span>
            <span>RAM: {computer.specs.ramGB || 'N/A'} GB</span>
            <span>Storage: {computer.specs.storageGB || 'N/A'} GB</span>
        </div>
    </div>

    <div class="purchase-form">
        <form method="POST" action="?/purchase">
            <!-- CAMPI NASCOSTI FONDAMENTALI PER L'AZIONE -->
            <input type="hidden" name="computerId" value={computer._id} />
            <input type="hidden" name="providerName" value={selectedProviderId} />
            <input type="hidden" name="totalPrice" value={bestDeal.finalPrice} />

            <div class="form-group">
                <label for="quantity-{computer._id}">Quantità da Acquistare:</label>
                <input type="number" id="quantity-{computer._id}" name="quantity" bind:value={quantity} min="1">
            </div>

            <h4>Offerte Fornitori:</h4>
            <div class="providers-table">
                {#each providerOffers as offer}
                    <label 
                        class="provider-row" 
                        class:highlight={offer.provider.name === bestDeal.provider?.name}
                        class:selected={selectedProviderId === offer.provider.name}
                    >
                        <input 
                            type="radio" 
                            name="provider" 
                            value={offer.provider.name}
                            bind:group={selectedProviderId}
                            class="sr-only"
                        >
                        <span>{offer.provider.name}</span>
                        <span>{offer.provider.deliveryTimeDays} giorni</span>
                        <span class="price">€{offer.finalPrice.toFixed(2)}</span>
                    </label>
                {/each}
            </div>

            <button type="submit" class="buy-button">Acquista</button>
        </form>
    </div>
</div>

<style>
    /* ... (gli stili rimangono invariati) ... */
    .card {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }
    .card-header, .card-body, .purchase-form {
        padding: 1.5rem;
    }
    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background-color: #f8f9fa;
    }
    .chip {
        background-color: #e9ecef;
        padding: 0.25rem 0.75rem;
        border-radius: 12px;
        font-size: 0.8rem;
    }
    .specs {
        display: flex;
        gap: 1rem;
        font-size: 0.9rem;
        color: #555;
        margin-top: 1rem;
    }
    .form-group {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
    }
    .form-group input {
        width: 80px;
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #ddd;
    }
    .providers-table {
        border: 1px solid #eee;
        border-radius: 6px;
        overflow: hidden;
    }
    .provider-row {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr;
        padding: 0.75rem;
        border-bottom: 1px solid #eee;
        cursor: pointer;
        transition: background-color 0.2s;
    }
    .provider-row:last-child {
        border-bottom: none;
    }
    .provider-row:hover {
        background-color: #f8f9fa;
    }
    .provider-row.selected {
         background-color: #e6f3ff;
    }
    .provider-row.highlight {
        font-weight: bold;
        background-color: #d4edda;
    }
    .price {
        text-align: right;
    }
    .buy-button {
        width: 100%;
        padding: 0.8rem;
        margin-top: 1rem;
        border: none;
        background-color: #8a2be2;
        color: white;
        font-size: 1rem;
        border-radius: 4px;
        cursor: pointer;
    }
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
</style>

