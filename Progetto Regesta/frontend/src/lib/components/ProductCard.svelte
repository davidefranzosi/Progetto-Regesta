<script>
    export let computer;
    export let providers;
    export let form;

    let quantityToPurchase = 1;
    let priority = 'price'; // 'price' or 'delivery'

    // Funzione per calcolare il prezzo finale con gli sconti
    function calculateFinalPrice(basePrice, quantity, provider) {
        const total = basePrice * quantity;
        let finalPrice = total;
        
        // Ordina gli sconti dal più alto al più basso per applicare quello corretto
        const sortedDiscounts = [...provider.discounts].sort((a, b) => b.threshold - a.threshold);

        for (const discount of sortedDiscounts) {
            if (total >= discount.threshold) {
                finalPrice = total * (1 - discount.percentage / 100);
                break;
            }
        }
        return finalPrice;
    }

    // Calcoli reattivi per trovare la migliore offerta
    $: providerDeals = providers.map(p => ({
        provider: p,
        finalPrice: calculateFinalPrice(computer.price, quantityToPurchase, p)
    }));

    $: bestDeal = providerDeals.reduce((best, current) => {
        if (priority === 'price') {
            return current.finalPrice < best.finalPrice ? current : best;
        } else { // priority === 'delivery'
            if (current.provider.deliveryTimeDays === best.provider.deliveryTimeDays) {
                // Se i tempi sono uguali, vince il prezzo più basso
                return current.finalPrice < best.finalPrice ? current : best;
            }
            return current.provider.deliveryTimeDays < best.provider.deliveryTimeDays ? current : best;
        }
    }, { finalPrice: Infinity, provider: { deliveryTimeDays: Infinity } });

</script>

<div class="product-card">
    <div class="card-header">
        <h3>{computer.brand} {computer.model}</h3>
        <span class="chip">{computer.type}</span>
    </div>
    <div class="card-body">
        <p><strong>CPU:</strong> {computer.specs.cpu || 'N/D'}</p>
        <p><strong>RAM:</strong> {computer.specs.ramGB || 'N/D'} GB</p>
        <p><strong>Archiviazione:</strong> {computer.specs.storageGB || 'N/D'} GB</p>
        <p><strong>Quantità in stock:</strong> {computer.quantity}</p>
        <p class="price">Prezzo unitario: {computer.price.toFixed(2)} €</p>
    </div>
    
    <!-- Form di Acquisto -->
    <form method="POST" action="?/purchase" class="purchase-form">
        
        <!-- CORREZIONE: Input nascosti per inviare dati cruciali all'azione -->
        <input type="hidden" name="computerId" value={computer._id} />
        <input type="hidden" name="currentQuantity" value={computer.quantity} />

        <div class="purchase-controls">
            <label for="quantity-{computer._id}">Quantità:</label>
            <input
                type="number"
                id="quantity-{computer._id}"
                name="quantity"
                bind:value={quantityToPurchase}
                min="1"
                class="quantity-input"
                aria-label="Quantità da acquistare"
            />
            <button type="submit" class="purchase-btn">Acquista</button>
        </div>

        {#if form?.purchaseError && form?.computerId === computer._id}
            <p class="error">{form.message}</p>
        {/if}
    </form>

    <div class="provider-info">
        <h4>Miglior Offerta ({priority === 'price' ? 'Prezzo' : 'Consegna'}):</h4>
        {#if bestDeal && bestDeal.provider.name}
             <div class="deal-highlight">
                <p><strong>Fornitore:</strong> {bestDeal.provider.name}</p>
                <p><strong>Prezzo Totale:</strong> {bestDeal.finalPrice.toFixed(2)} €</p>
                <p><strong>Consegna in:</strong> {bestDeal.provider.deliveryTimeDays} giorni</p>
            </div>
        {:else}
            <p>Nessuna offerta disponibile.</p>
        {/if}
    </div>
</div>

<style>
    /* Stili CSS invariati */
    .product-card {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        padding: 1.5rem;
        display: flex;
        flex-direction: column;
    }
    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #eee;
        padding-bottom: 1rem;
        margin-bottom: 1rem;
    }
    h3 { margin: 0; }
    .chip {
        background-color: #f0f0f0;
        padding: 0.3rem 0.7rem;
        border-radius: 12px;
        font-size: 0.8rem;
    }
    .price {
        font-size: 1.2rem;
        font-weight: bold;
        color: #333;
    }
    .purchase-form {
        margin-top: 1rem;
    }
    .purchase-controls {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    .quantity-input {
        width: 70px;
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    .purchase-btn {
        padding: 0.6rem 1.2rem;
        border: none;
        background-color: #28a745;
        color: white;
        border-radius: 4px;
        cursor: pointer;
        transition: background-color 0.2s;
    }
    .purchase-btn:hover {
        background-color: #218838;
    }
    .provider-info {
        margin-top: 1.5rem;
        padding-top: 1.5rem;
        border-top: 1px solid #eee;
    }
    .deal-highlight {
        background: #eaf6ff;
        border: 1px solid #b3d7ff;
        border-radius: 4px;
        padding: 1rem;
    }
    .error {
        color: #d9534f;
        font-size: 0.9rem;
        margin-top: 0.5rem;
    }
</style>

