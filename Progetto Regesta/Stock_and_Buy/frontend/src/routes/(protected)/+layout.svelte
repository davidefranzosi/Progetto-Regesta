<script>
    import { page } from '$app/stores';
    import { slide } from 'svelte/transition';

    /** @type {import('./$types').PageData} */
    export let data;

    let showMenu = false;

    function toggleMenu() {
        showMenu = !showMenu;
    }
</script>

<!-- Layout per la Navbar in ogni pagina protetta -->
<header>
    <nav>
        <a href="/dashboard" class="logo">Stock and Buy</a>
        
        <div class="nav-links">
            <!-- Link di navigazione principali -->
            {#if $page.route.id !== '/(protected)/dashboard'}
                <a href="/dashboard">Dashboard</a>
            {/if}
            {#if $page.route.id !== '/(protected)/stock'}
                <a href="/stock">Stock</a>
            {/if}
            {#if $page.route.id !== '/(protected)/shop'}
                <a href="/shop">Shop</a>
            {/if}
            
            <!-- Link admin -->
            {#if data.user?.role === 'admin'}
                {#if $page.route.id !== '/(protected)/admin'}
                    <a href="/admin">Gestione Prodotti</a>
                {/if}
                {#if $page.route.id !== '/(protected)/admin/payment'}
                     <a href="/admin/payment">Pagamenti</a>
                {/if}
                {#if $page.route.id !== '/(protected)/admin/inbox'}
                    <a href="/admin/inbox">Posta in Arrivo</a>
                {/if}
            {/if}
        </div>

        <div class="profile-section">
            {#if data.company?.paymentMethod}
                <div class="payment-display">
                    <span class="icon">💳</span>
                    <span>{data.company.paymentMethod.type}</span>
                </div>
            {/if}

            <div class="profile-menu">
                <button on:click={toggleMenu} class="profile-button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    <span>{data.user?.username}</span>
                </button>
                {#if showMenu}
                    <ul class="dropdown" transition:slide={{ duration: 200 }}>
                        <!-- NUOVO LINK AGGIUNTO QUI -->
                        {#if data.user?.role !== 'admin'}
                            <li><a href="/contact">Contatta Admin</a></li>
                        {/if}
                        <li><a href="/settings">Impostazioni</a></li>
                        <li>
                            <form method="POST" action="/logout" style="margin:0;">
                                <button type="submit" class="logout-btn">Logout</button>
                            </form>
                        </li>
                    </ul>
                {/if}
            </div>
        </div>
    </nav>
</header>

<main>
    <slot />
</main>


<!-- CSS -->
<style>
    header {
        background-color: #fff;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        padding: 0 2rem;
    }
    nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 64px;
        max-width: 1200px;
        margin: 0 auto;
    }
    .logo {
        font-weight: bold;
        font-size: 1.5rem;
        text-decoration: none;
        color: #333;
    }
    .nav-links {
        display: flex;
        gap: 2rem;
        flex-grow: 1;
        margin-left: 3rem;
    }
    .nav-links a {
        text-decoration: none;
        color: #555;
        font-weight: 500;
        padding-bottom: 4px;
        border-bottom: 2px solid transparent;
        transition: color 0.2s, border-color 0.2s;
    }
    .nav-links a:hover{
        color: #8a2be2;
        border-bottom-color: #8a2be2;
    }
    .profile-section {
        display: flex;
        align-items: center;
        gap: 1.5rem;
    }
    .payment-display {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background-color: #f0f4f8;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.9rem;
        color: #4a5568;
        white-space: nowrap;
    }
    .profile-menu {
        position: relative;
    }
    .profile-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: none;
        border: none;
        cursor: pointer;
        font-size: 1rem;
    }
    .dropdown {
        position: absolute;
        top: 100%;
        right: 0;
        margin-top: 0.5rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        list-style: none;
        padding: 0.5rem 0;
        width: 180px;
        z-index: 10;
        overflow: hidden;
    }
    .dropdown li a, .logout-btn {
        display: block;
        width: 100%;
        text-align: left;
        padding: 0.75rem 1.5rem;
        text-decoration: none;
        color: #333;
        background: none;
        border: none;
        font-size: 1rem;
        cursor: pointer;
    }
    .dropdown li a:hover, .logout-btn:hover {
        background-color: #f7f7f7;
    }
    main {
        padding-top: 2rem;
    }
</style>

