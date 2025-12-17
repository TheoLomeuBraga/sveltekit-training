<script lang="ts">
    import favicon from "$lib/assets/favicon.svg";

    let { children } = $props();

    import PageSelection from "$lib/PageSelection.svelte";
</script>

<PageSelection />

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
