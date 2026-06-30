<script>
	import { setContext } from 'svelte';
	import { locale } from 'svelte-i18n';
	import '../app.css';
	import '../i18n';

	export let data;

	setContext('media_uri', data.media_uri);

	function toggleLanguage() {
		if ($locale === 'en') {
			locale.set('fr');
			localStorage.setItem('locale', 'fr');
		} else {
			locale.set('en');
			localStorage.setItem('locale', 'en');
		}
	}

	setContext('toggleLanguage', toggleLanguage);
	setContext('currentLocale', locale);
</script>

<slot />

<style lang="postcss">
	:global(body) {
		@apply font-sans;
	}
</style>
