<!-- The one drawing of a species and its seedlot, everywhere: species over seedlot, the seedlot underlined rust. One
  size, one font; its caller sets neither. -->
<script lang="ts">
let { species, seedlot }: { species: string; seedlot: string } = $props();
</script>

<span class="ss">{#if species}<b data-species>{species}</b>{/if}{#if seedlot}<s data-tag>{seedlot}</s>{/if}</span>

<style>
.ss {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    min-width: 0;
    max-width: 100%;
    color: #fff;
    font: 400 16px/1.1 var(--rt-font-display);
    text-align: left;
    text-shadow: 0 1px 0 #000;
}
b,
s {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font: inherit;
    text-decoration: none;
}
s {
    border-bottom: 2px solid var(--rust);
}
</style>
