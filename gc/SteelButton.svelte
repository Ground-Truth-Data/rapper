<!--
  SteelButton (LAWS 4–6): one placard on steel, the whole thing one button: a drawer's title, or an action (make
  block, reshape, add, remove) as icon + word. No border, no pencil (steel already says editable), no chevron.
-->
<script lang="ts">
import type { ComponentProps } from "svelte";
import Plaque from "./Plaque.svelte";

const { class: className = "", ...rest }: ComponentProps<typeof Plaque> = $props();
</script>

<Plaque class="plaque--steel {className}" {...rest} />
