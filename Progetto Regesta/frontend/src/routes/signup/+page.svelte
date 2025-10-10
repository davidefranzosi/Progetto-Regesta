<script>
    /** @type {import('./$types').ActionData} */
    export let form;
</script>

<svelte:head>
    <title>Registrati</title>
</svelte:head>

<div class="auth-container">
    <div class="auth-card">
        {#if form?.success}
            <h2>Registrazione Completata!</h2>
            <p>Il tuo account Stock and Buy è stato creato. Ora puoi accedere.</p>
            <a href="/login" class="button">Vai al Login</a>
        {:else}
            <h1 class="h1"><strong>Stock and Buy</strong></h1>
            <h2>Crea un Nuovo Account</h2>
            <form method="POST">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>

                <hr>
                <p class="section-title">Informazioni Aziendali</p>

                <div class="form-group">
                    <label for="company">Azienda</label>
                    <input type="text" id="company" name="company" required>
                </div>
                <div class="form-group">
                    <label for="companyIdentifier">Codice Identificativo Aziendale</label>
                    <input type="text" id="companyIdentifier" name="companyIdentifier" required>
                </div>
                
                <hr>

                <div class="form-group">
                    <label for="adminSecret">Chiave Admin (Opzionale)</label>
                    <input type="password" id="adminSecret" name="adminSecret">
                </div>

                {#if form?.error}
                    <p class="error">{form.error}</p>
                {/if}

                <button type="submit">Registrati</button>
            </form>
            <div class="switch-link">
                <p>Hai già un account? <a href="/login" class="login_button">Accedi</a></p>
            </div>
        {/if}
    </div>
</div>

<style>
    .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 80vh;
        background-color: #f4f4f9;
        padding: 2rem 0;
    }
    .auth-card {
        background: white;
        padding: 2.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 450px;
        text-align: center;
    }
     h2 {
        margin-bottom: 1.5rem;
        color: #333;

    }
    .h1{
        margin-bottom: 1.5rem;
        align-items: center;
    }
    .form-group {
        margin-bottom: 1.5rem;
        text-align: left;
    }
    label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: #555;
    }
    input {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        box-sizing: border-box;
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
    .switch-link {
        margin-top: 1.5rem;
    }
    .error {
        color: #d9534f;
        margin-bottom: 1rem;
    }
    hr {
        border: none;
        border-top: 1px solid #eee;
        margin: 2rem 0;
    }
    .section-title {
        font-size: 0.9rem;
        color: #777;
        margin-bottom: 1rem;
        text-align: center;
        text-transform: uppercase;
    }
    .button {
        display: inline-block;
        margin-top: 1rem;
        padding: 0.8rem 1.5rem;
        background-color: #5cb85c;
        color: white;
        text-decoration: none;
        border-radius: 4px;
    }
    .login_button{
        color:#8a2be2;
    }
</style>

