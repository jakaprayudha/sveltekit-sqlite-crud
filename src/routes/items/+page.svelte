<script lang="ts">
  export let data;

  type Item = {
    id: number;
    name: string;
  };

  let items: Item[] = data.items;
  let name = "";
  let editingId: number | null = null;

  async function refresh() {
    const res = await fetch("/items");
    items = await res.json();
  }

  async function create() {
    if (!name.trim()) return;

    await fetch("/items", {
      method: "POST",
      body: JSON.stringify({ name })
    });

    name = "";
    refresh();
  }

  async function update(item: Item) {
    await fetch("/items", {
      method: "PUT",
      body: JSON.stringify(item)
    });

    editingId = null;
    refresh();
  }

  async function remove(id: number) {
    await fetch("/items", {
      method: "DELETE",
      body: JSON.stringify({ id })
    });

    refresh();
  }
</script>

<div class="page">
  <div class="card">
    <header>
      <h1>📦 Items Manager</h1>
      <p>SvelteKit · SQLite · TypeScript</p>
    </header>

    <!-- CREATE -->
    <div class="create">
      <input
        bind:value={name}
        placeholder="Tambah item baru..."
        on:keydown={(e) => e.key === "Enter" && create()}
      />
      <button class="primary" on:click={create}>Tambah</button>
    </div>

    <!-- LIST -->
    <ul class="list">
      {#each items as item}
        <li class="row">
          {#if editingId === item.id}
            <input
              class="edit"
              bind:value={item.name}
              on:keydown={(e) => e.key === "Enter" && update(item)}
            />
            <div class="actions">
              <button class="save" on:click={() => update(item)}>Simpan</button>
              <button class="cancel" on:click={() => editingId = null}>Batal</button>
            </div>
          {:else}
            <span>{item.name}</span>
            <div class="actions">
              <button class="edit-btn" on:click={() => editingId = item.id}>Edit</button>
              <button class="delete" on:click={() => remove(item.id)}>Hapus</button>
            </div>
          {/if}
        </li>
      {/each}
    </ul>

    {#if items.length === 0}
      <p class="empty">Belum ada data</p>
    {/if}
  </div>
</div>

<style>
  .page {
    min-height: 100vh;
    background: linear-gradient(135deg, #eef2ff, #f8fafc);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 24px;
  }

  .card {
    width: 100%;
    max-width: 520px;
    background: white;
    padding: 24px;
    border-radius: 14px;
    box-shadow: 0 20px 40px rgba(0,0,0,.1);
  }

  header h1 {
    margin: 0;
    font-size: 1.5rem;
  }

  header p {
    margin: 4px 0 20px;
    color: #64748b;
    font-size: .9rem;
  }

  .create {
    display: flex;
    gap: 10px;
    margin-bottom: 18px;
  }

  input {
    flex: 1;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid #cbd5f5;
    font-size: .95rem;
  }

  input:focus {
    outline: none;
    border-color: #6366f1;
  }

  button {
    padding: 8px 14px;
    border-radius: 10px;
    border: none;
    font-size: .85rem;
    cursor: pointer;
  }

  .primary {
    background: #6366f1;
    color: white;
  }

  .list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
    background: #f8fafc;
    border-radius: 10px;
    margin-bottom: 8px;
  }

  .actions {
    display: flex;
    gap: 6px;
  }

  .edit-btn { background: #e0e7ff; }
  .save { background: #22c55e; color: white; }
  .cancel { background: #e5e7eb; }
  .delete { background: #ef4444; color: white; }

  .empty {
    text-align: center;
    color: #94a3b8;
    margin-top: 16px;
  }
</style>