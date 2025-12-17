<script lang="ts">
    export let data;
</script>

<form method="POST" action="?/add_pressed">
    <button>times pressed: {data.presses}</button>
</form>
