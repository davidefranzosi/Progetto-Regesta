<script>
    import { page } from '$app/stores';

    let showDropdown = false;

    // Funzione per mostrare/nascondere il menu a tendina
    function toggleDropdown() {
        showDropdown = !showDropdown;
    }

    // Funzione per chiudere il menu se si clicca altrove nella pagina
    function closeDropdown() {
        showDropdown = false;
    }
</script>

<!-- Questo gestisce la chiusura del menu quando si clicca fuori -->
<svelte:body on:click={closeDropdown} />

<header class="main-header">
    <div class="logo">
        <a href="/dashboard">GestionePC</a>
    </div>
    <nav class="main-nav">
        <!-- Mostra il link solo se non siamo già su quella pagina -->
        {#if $page.url.pathname !== '/dashboard'}
            <a href="/dashboard">Dashboard</a>
        {/if}
        {#if $page.url.pathname !== '/shop'}
            <a href="/shop">Shop</a>
        {/if}
        {#if $page.url.pathname !== '/stock'}
            <a href="/stock">Stock</a>
        {/if}
        {#if $page.data.user?.role === 'admin' && $page.url.pathname !== '/admin'}
            <a href="/admin">Admin</a>
        {/if}
    </nav>
    <div class="profile-menu">
        <a href="/settings">
        <button class="profile-btn" on:click|stopPropagation={toggleDropdown} aria-haspopup="true" aria-expanded={showDropdown}>
            <span>{$page.data.user?.username}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </button>
        </a>
    </div>
</header>

<main class="main-content">
    <slot />
</main>

<style>
    .main-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 2rem;
        background-color: #fff;
        border-bottom: 1px solid #e0e0e0;
        height: 64px;
    }
    .logo a {
        font-weight: bold;
        font-size: 1.5rem;
        text-decoration: none;
        color: #333;
    }
    .main-nav {
        display: flex;
        gap: 2rem;
    }
    .main-nav a {
        text-decoration: none;
        color: #555;
        font-weight: 500;
        transition: color 0.2s;
    }
    .main-nav a:hover {
        color: #8a2be2;
    }
    .profile-menu {
        position: relative;
    }
    .profile-btn {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 4px;
    }
    .profile-btn:hover {
        background-color: #f4f4f9;
    }
    .main-content {
        padding: 2rem;
        background-color: #f4f4f9;
        min-height: calc(100vh - 64px);
    }
</style>

