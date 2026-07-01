<script lang="ts">
	import { CurrentLocale } from '$ts/client/stores';
	import { _ } from 'svelte-i18n';

	export let variant: 'inline' | 'dropdown' = 'inline';

	let dropdownOpen = false;
</script>

{#if variant === 'inline'}
	<div class="flex items-center gap-2 rounded-md bg-zinc-200 p-2">
		<button
			on:click={() => {
				CurrentLocale.set('en');
				localStorage.setItem('locale', 'en');
			}}
			class={`px-2 py-1 rounded transition-colors ${
				$CurrentLocale === 'en'
					? 'bg-blue-600 text-white font-bold'
					: 'text-zinc-600 hover:bg-zinc-300'
			}`}
			title="English"
		>
			🇬🇧 EN
		</button>
		<span class="text-zinc-400">|</span>
		<button
			on:click={() => {
				CurrentLocale.set('fr');
				localStorage.setItem('locale', 'fr');
			}}
			class={`px-2 py-1 rounded transition-colors ${
				$CurrentLocale === 'fr'
					? 'bg-blue-600 text-white font-bold'
					: 'text-zinc-600 hover:bg-zinc-300'
			}`}
			title="Français"
		>
			🇫🇷 FR
		</button>
	</div>
{:else if variant === 'dropdown'}
	<div class="relative">
		<button
			on:click={() => (dropdownOpen = !dropdownOpen)}
			class="px-3 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 transition-colors flex items-center gap-2"
		>
			<i class="bi bi-globe" />
			{$_('language.label')}
			<i class="bi bi-chevron-down" />
		</button>
		{#if dropdownOpen}
			<div class="absolute top-full mt-1 right-0 bg-white border border-zinc-300 rounded-md shadow-lg z-10">
				<button
					on:click={() => {
						CurrentLocale.set('en');
						localStorage.setItem('locale', 'en');
						dropdownOpen = false;
					}}
					class={`w-full text-left px-4 py-2 hover:bg-zinc-100 ${
						$CurrentLocale === 'en' ? 'bg-blue-50' : ''
					}`}
				>
					🇬🇧 {$_('language.english')}
				</button>
				<button
					on:click={() => {
						CurrentLocale.set('fr');
						localStorage.setItem('locale', 'fr');
						dropdownOpen = false;
					}}
					class={`w-full text-left px-4 py-2 hover:bg-zinc-100 ${
						$CurrentLocale === 'fr' ? 'bg-blue-50' : ''
					}`}
				>
					🇫🇷 {$_('language.french')}
				</button>
			</div>
		{/if}
	</div>
{/if}
