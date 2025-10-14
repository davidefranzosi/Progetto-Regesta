<script>
    /** @type {import('./$types').PageData} */
    export let data;
</script>

<svelte:head>
    <title>Posta in Arrivo - Regesta Stock</title>
</svelte:head>

<div class="inbox-container">
    <h1>Posta in Arrivo</h1>

    <div class="card">
        {#if data.messages && data.messages.length > 0}
            <ul class="message-list">
                {#each data.messages as message (message._id)}
                    <li class:unread={!message.isRead}>
                        <details>
                            <summary>
                                <div class="summary-content">
                                    <span class="sender">Da: {message.sender.username}</span>
                                    <span class="subject">{message.subject}</span>
                                    <span class="date">{new Date(message.createdAt).toLocaleString('it-IT')}</span>
                                </div>
                            </summary>
                            <div class="message-body">
                                <p>{message.body}</p>
                                {#if !message.isRead}
                                    <form method="POST" action="?/markAsRead">
                                        <input type="hidden" name="messageId" value={message._id}>
                                        <button type="submit">Segna come letto</button>
                                    </form>
                                {/if}
                            </div>
                        </details>
                    </li>
                {/each}
            </ul>
        {:else if data.error}
            <p class="error">{data.error}</p>
        {:else}
            <p>Nessun messaggio nella posta in arrivo.</p>
        {/if}
    </div>
</div>

<!-- CSS -->
<style>
    .inbox-container { max-width: 900px; margin: 2rem auto; padding: 1rem; }
    .card { background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .message-list { list-style: none; padding: 0; }
    .message-list li { border: 1px solid #eee; border-radius: 6px; margin-bottom: 1rem; }
    .message-list li.unread { border-left: 4px solid #8a2be2; font-weight: bold; }
    summary { cursor: pointer; padding: 1rem; }
    .summary-content { display: grid; grid-template-columns: 150px 1fr 180px; align-items: center; }
    .date { font-size: 0.9rem; color: #666; text-align: right; }
    .message-body { padding: 1rem; border-top: 1px solid #eee; }
    .message-body button { margin-top: 1rem; }
    .error { color: red; }
</style>
