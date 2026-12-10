<script lang="ts">
import HollowPill from "./Pill.svelte";
import SharedPill from "./SharedPill.svelte";

let { ongo }: { ongo?: () => void } = $props();
</script>

<HollowPill {ongo}><SharedPill shared={{ n: 2 }} /></HollowPill>
