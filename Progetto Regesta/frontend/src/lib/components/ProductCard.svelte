<script>
    // Questo componente riceve i dati del singolo computer e la lista dei fornitori
    export let computer;
    export let providers;
    export let priority; // Nuova prop: 'price' o 'time'

    let quantity = 1; // La quantità è ora uno stato locale del componente

    /**
     * Calcola il prezzo finale tenendo conto degli sconti di un fornitore.
     */
    function calculateFinalPrice(basePrice, qty, provider) {
        const baseTotal = (basePrice || 0) * qty;
        let applicableDiscount = 0;
        
        const sortedDiscounts = provider.discounts.slice().sort((a, b) => b.threshold - a.threshold);

        for (const discount of sortedDiscounts) {
            if (baseTotal >= discount.threshold) {
                applicableDiscount = discount.discountPercentage;
                break;
            }
        }
        
        const discountAmount = (baseTotal * applicableDiscount) / 100;
        return baseTotal - discountAmount;
    }

    // Calcoli reattivi con $:
    // Questi si aggiornano automaticamente quando la `quantity` o `priority` cambia
    $: providerOffers = providers.map(p => ({
        provider: p,
        finalPrice: calculateFinalPrice(computer.price, quantity, p)
    }));
    
    // Logica corretta per trovare la migliore offerta in base alla priorità
    $: bestDeal = providerOffers.reduce((best, current) => {
        if (priority === 'price') {
            // Priorità al prezzo: trova il più basso
            return current.finalPrice < best.finalPrice ? current : best;
        } else { // priority === 'time'
            // Priorità al tempo: trova il più veloce
            if (current.provider.deliveryTimeDays < best.provider.deliveryTimeDays) {
                return current;
            }
            // A parità di tempo di consegna, vince il più economico
            if (current.provider.deliveryTimeDays === best.provider.deliveryTimeDays && current.finalPrice < best.finalPrice) {
                return current;
            }
            return best;
        }
    }, { 
        // Valore iniziale per il confronto
        finalPrice: Infinity, 
        provider: { deliveryTimeDays: Infinity } 
    });
</script>

<div class="card">
    <div class="card-header">
        <h3>{computer.brand} {computer.model}</h3>
        <p class="price">Prezzo base: €{computer.price?.toFixed(2) || 'N/D'}</p>
    </div>
    
    <div class="card-body">
        <div class="purchase-controls">
            <label for="quantity-{computer._id}">Quantità da acquistare:</label>
            <input
                type="number"
                id="quantity-{computer._id}"
                bind:value={quantity}
                min="1"
                step="1"
            />
        </div>

        <h4>Offerte Fornitori (per {quantity} unità):</h4>
        <ul class="provider-list">
            {#each providerOffers as { provider, finalPrice }}
                <li class:best-deal={bestDeal.provider && provider._id === bestDeal.provider._id}>
                    <div class="provider-info">
                        <span>{provider.name}</span>
                        <span class="delivery-time">Consegna: {provider.deliveryTimeDays} giorni</span>
                    </div>
                    <strong>€{finalPrice.toFixed(2)}</strong>
                    {#if bestDeal.provider && provider._id === bestDeal.provider._id}
                        <span class="badge">Miglior Offerta</span>
                    {/if}
                </li>
            {/each}
        </ul>
    </div>

    <div class="card-footer">
        <form method="POST" action="?/purchase">
            <input type="hidden" name="computerId" value={computer._id}>
            <input type="hidden" name="currentStock" value={computer.quantity}>
            <input type="hidden" name="quantity" value={quantity}>
            <button type="submit">Aggiungi allo Stock</button>
        </form>
    </div>
</div>

<style>
    .card { display: flex; flex-direction: column; background: #fff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .card-header { padding: 1rem; border-bottom: 1px solid #eee; }
    .card-header h3 { margin: 0 0 0.25rem 0; }
    .price { margin: 0; color: #666; }
    .card-body { padding: 1rem; flex-grow: 1; }
    .purchase-controls { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
    .purchase-controls input { padding: 0.5rem; width: 80px; text-align: center; border: 1px solid #ccc; border-radius: 4px; }
    .provider-list { list-style: none; padding: 0; margin: 0; }
    .provider-list li { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-radius: 4px; margin-bottom: 0.5rem; background: #f4f4f9; }
    .provider-list li.best-deal { background: #e6ffed; border: 1px solid #5cb85c; }
    .provider-info { display: flex; flex-direction: column; }
    .delivery-time { font-size: 0.8rem; color: #777; }
    .badge { background: #5cb85c; color: white; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.75rem; margin-left: 0.5rem; }
    .card-footer { padding: 1rem; background: #f9f9f9; border-top: 1px solid #eee; }
    button { width: 100%; padding: 0.8rem; background: #8a2be2; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 1rem; }
</style>

