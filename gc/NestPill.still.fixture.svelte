<script lang="ts">
import NestPill from "./NestPill.svelte";
import SharedPill from "./SharedPill.svelte";

let { ongo }: { ongo?: () => void } = $props();
</script>

<NestPill {ongo}><SharedPill shared={{ n: 2 }} /></NestPill>
