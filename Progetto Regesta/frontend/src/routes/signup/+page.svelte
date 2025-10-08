<script>
    /** @type {import('./$types').ActionData} */
    export let form;
</script>

<svelte:head>
    <title>Registrati</title>
</svelte:head>

<div class="auth-container">
    <div class="card">
        <h1>Crea un Account</h1>
        {#if form?.success}
            <p class="success">Registrazione avvenuta con successo! Ora puoi <a href="/login">accedere</a>.</p>
        {:else}
            <form method="POST">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" name="username" required />
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <div class="form-group">
                    <label for="adminSecret">Codice Admin (opzionale)</label>
                    <input type="password" id="adminSecret" name="adminSecret" placeholder="Lascia vuoto se non sei admin" />
                </div>

                {#if form?.error}
                    <p class="error">{form.error}</p>
                {/if}

                <button type="submit" class="button-primary">Registrati</button>
            </form>
            <p class="switch-form">
                Hai già un account? <a href="/login">Accedi</a>
            </p>
        {/if}
    </div>
</div>

<style>
    /* Stili identici alla pagina di login, per coerenza */
    .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: #f3f4f6;
        font-family: sans-serif;
    }
    .card {
        background: white;
        padding: 2.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        width: 100%;
        max-width: 400px;
        text-align: center;
    }
    h1 {
        margin-bottom: 1.5rem;
    }
    .form-group {
        text-align: left;
        margin-bottom: 1.5rem;
    }
    label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: bold;
    }
    input {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        box-sizing: border-box;
    }
    .button-primary {
        width: 100%;
        padding: 0.75rem;
        border: none;
        background-color: #8a2be2;
        color: white;
        font-size: 1rem;
        border-radius: 4px;
        cursor: pointer;
    }
    .error {
        color: #e53e3e;
        margin-bottom: 1rem;
    }
    .success {
        color: #38a169;
        font-size: 1.1rem;
    }
    .switch-form {
        margin-top: 1.5rem;
    }
</style>
