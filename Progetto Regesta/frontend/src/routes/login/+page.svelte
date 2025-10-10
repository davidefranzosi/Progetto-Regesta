<script>
    /** @type {import('./$types').PageData} */
    export let form;
</script>

<svelte:head>
    <title>Login - Regesta Stock</title>
</svelte:head>

<div class="auth-container">
    <div class="auth-card">
        <h1><strong>Benvenuto in Stock and Buy</strong></h1>
        <h2>Accedi al tuo account</h2>
        <form method="POST">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" required>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
            </div>

            {#if form?.error}
                <p class="error">{form.error}</p>
            {/if}

            <button type="submit">Accedi</button>
        </form>
        <div class="switch-link">
            <p>Non hai un account? <a href="/signup" class="register_button">Registrati</a></p>
        </div>
    </div>
</div>

<style>
    /* Stili CSS invariati */
    .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 80vh;
        background-color: #f4f4f9;
    }
    .auth-card {
        background: white;
        padding: 2.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 400px;
        text-align: center;
    }
    h1 {
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
    }
    h2 {
        margin-bottom: 1.5rem;
        color: #555;
        font-weight: normal;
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
    .register_button{
        color: #7324bb;
    }
</style>

