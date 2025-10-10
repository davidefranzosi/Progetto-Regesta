<script>
    import { page } from '$app/stores';
    import { slide } from 'svelte/transition';

    /** @type {import('./$types').PageData} */
    export let data;

    let showProfileMenu = false;

    function toggleProfileMenu() {
        showProfileMenu = !showProfileMenu;
    }
</script>

<div class="app-layout">
    <header>
        <nav>
            <a href="/dashboard" class="logo">
                <strong>Stock and Buy</strong>
            </a>
            <ul class="nav-links">
                {#if !$page.url.pathname.includes('/stock')}
                    <li><a href="/stock" class:active={$page.url.pathname.includes('/stock')}>Stock</a></li>
                {/if}
                {#if !$page.url.pathname.includes('/shop')}
                    <li><a href="/shop" class:active={$page.url.pathname.includes('/shop')}>Shop</a></li>
                {/if}
                {#if data.user?.role === 'admin' && !$page.url.pathname.includes('/admin')}
                    <li><a href="/admin" class:active={$page.url.pathname.includes('/admin')}>Admin</a></li>
                {/if}
            </ul>
            <div class="profile-section">
                {#if data.user}
                    <button class="profile-button" on:click={toggleProfileMenu} aria-haspopup="true" aria-expanded={showProfileMenu}>
                        {data.user.username.charAt(0).toUpperCase()}
                    </button>
                    {#if showProfileMenu}
                        <div class="profile-menu" transition:slide={{ duration: 200 }}>
                            <div class="menu-header">
                                Connesso come<br><strong>{data.user.username}</strong>
                            </div>
                            <a href="/settings">Impostazioni</a>
                            <form method="POST" action="/logout">
                                <button type="submit">Logout</button>
                            </form>
                        </div>
                    {/if}
                {/if}
            </div>
        </nav>
    </header>

    <main>
        <slot />
    </main>
</div>

<style>
    /* Stili CSS invariati */
    header {
        background-color: #fff;
        padding: 0 2rem;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        position: sticky;
        top: 0;
        z-index: 10;
    }
    nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 60px;
    }
    .logo {
        font-size: 1.5rem;
        font-weight: 600;
        color: #333;
        text-decoration: none;
    }
    .nav-links {
        display: flex;
        gap: 2rem;
        list-style: none;
        margin: 0;
        padding: 0;
    }
    .nav-links a {
        text-decoration: none;
        color: #555;
        font-weight: 500;
        padding-bottom: 5px;
        border-bottom: 2px solid transparent;
        transition: color 0.2s, border-color 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
        color: #8a2be2;
        border-bottom-color: #8a2be2;
    }
    .profile-section {
        position: relative;
    }
    .profile-button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: #8a2be2;
        color: white;
        border: none;
        font-size: 1.2rem;
        font-weight: bold;
        cursor: pointer;
    }
    .profile-menu {
        position: absolute;
        top: 50px;
        right: 0;
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.15);
        width: 200px;
        overflow: hidden;
    }
    .menu-header {
        padding: 1rem;
        border-bottom: 1px solid #f0f0f0;
        background: #f9f9f9;
    }
    .profile-menu a, .profile-menu button {
        display: block;
        width: 100%;
        text-align: left;
        padding: 0.8rem 1rem;
        border: none;
        background: none;
        cursor: pointer;
        font-size: 1rem;
        text-decoration: none;
        color: #333;
    }
    .profile-menu a:hover, .profile-menu button:hover {
        background-color: #f5f5f5;
    }
</style>

