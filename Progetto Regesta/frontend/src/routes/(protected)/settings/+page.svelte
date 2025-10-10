<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<svelte:head>
    <title>Impostazioni Account - Stock and Buy</title>
</svelte:head>

<div class="settings-container">
    <h1>Impostazioni Account</h1>

    <!-- Sezione Dati Profilo -->
    <div class="card">
        <h2>Il Tuo Profilo</h2>
        {#if data.error}
            <p class="error">{data.error}</p>
        {:else if data.profile}
            <div class="profile-details">
                <p><strong>Username:</strong> {data.profile.username}</p>
                <p><strong>Email:</strong> {data.profile.email}</p>
                <p><strong>Azienda:</strong> {data.profile.company.name || 'Non specificata'}</p>
                <p><strong>Codice Aziendale:</strong> {data.profile.company.companyIdentifier || 'Non specificato'}</p>
                <p><strong>Ruolo:</strong> <span class="role-chip {data.profile.role}">{data.profile.role}</span></p>
            </div>
        {:else}
            <p>Caricamento dei dati del profilo...</p>
        {/if}
    </div>
</div>

<style>
    .settings-container {
        max-width: 800px;
        margin: 2rem auto;
        padding: 0 1rem;
    }
    .card {
        background: #fff;
        border-radius: 8px;
        padding: 2rem;
        margin-bottom: 2rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }
    h1, h2 {
        margin-top: 0;
    }
    .profile-details p {
        margin: 0.75rem 0;
        font-size: 1.1rem;
        border-bottom: 1px solid #f0f0f0;
        padding-bottom: 0.75rem;
    }
    .profile-details p:last-child {
        border-bottom: none;
    }
    .role-chip {
        padding: 0.2rem 0.6rem;
        border-radius: 12px;
        font-size: 0.9rem;
        font-weight: bold;
        text-transform: capitalize;
    }
    .role-chip.admin {
        background-color: #f8d7da;
        color: #721c24;
    }
    .role-chip.user {
        background-color: #d4edda;
        color: #155724;
    }
    .error {
        color: #d9534f;
    }
</style>

        