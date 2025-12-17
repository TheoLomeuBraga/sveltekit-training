<script lang="ts">
    export let data;
</script>

{#each data.itens as item}
    <li>{item}</li>
{/each}

<form method="POST" action="?/add_item_to_list">
    <label>
        Item
        <input name="item" type="item" />
    </label>
    <button>register</button>
</form>
