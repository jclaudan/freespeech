<script>
	import { setContext } from 'svelte';
	import { locale } from 'svelte-i18n';
	import { CurrentLocale } from '$ts/client/stores';
	import '../app.css';
	import '../i18n';

	export let data;

	setContext('media_uri', data.media_uri);

	// Sync svelte-i18n locale with our stores
	$: if ($CurrentLocale) {
		locale.set($CurrentLocale);
	}
</script>

<slot />

<style lang="postcss">
	:global(body) {
		@apply font-sans;
	}
</style>
