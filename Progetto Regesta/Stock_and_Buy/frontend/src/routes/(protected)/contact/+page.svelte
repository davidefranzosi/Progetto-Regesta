<script>
    /** @type {import('./$types').ActionData} */
    export let form;
</script>

<svelte:head>
    <title>Contatta l'Admin - Regesta Stock</title>
</svelte:head>

<div class="contact-container">
    <h1>Contatta l'Amministratore</h1>

    <div class="card">
        {#if form?.success}
            <div class="success-message">
                <h2>Messaggio Inviato!</h2>
                <p>{form.success}</p>
                <a href="/dashboard" class="button">Torna alla Dashboard</a>
            </div>
        {:else}
            <form method="POST" action="?/sendMessage">
                <div class="form-group">
                    <label for="subject">Oggetto</label>
                    <input type="text" id="subject" name="subject" required>
                </div>
                <div class="form-group">
                    <label for="body">Messaggio</label>
                    <textarea id="body" name="body" rows="6" required></textarea>
                </div>

                {#if form?.error}
                    <p class="error">{form.error}</p>
                {/if}

                <button type="submit">Invia Messaggio</button>
            </form>
        {/if}
    </div>
</div>


<!-- CSS -->
<style>
    .contact-container { max-width: 700px; margin: 2rem auto; padding: 1rem; }
    .card { background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: bold; }
    input, textarea { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
    button { width: 100%; padding: 0.8rem; border: none; background-color: #8a2be2; color: white; font-size: 1rem; border-radius: 4px; cursor: pointer; }
    .error { color: red; text-align: center; margin-top: 1rem; }
    .success-message { text-align: center; }
    .button { display: inline-block; margin-top: 1rem; padding: 0.8rem 1.5rem; background-color: #28a745; color: white; text-decoration: none; border-radius: 4px; }
</style>
