<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { locale } from 'svelte-i18n';
	import { getContext } from 'svelte';

	export let data;

	const toggleLanguage = getContext('toggleLanguage');
	const currentLocale = getContext('currentLocale');
</script>

<svelte:head>
	<title>
		{#if $locale === 'fr'}
			FreeSpeech CAA - CAA gratuit et open-source pour tous
		{:else}
			FreeSpeech AAC - Free and Open-Source AAC For Everyone
		{/if}
	</title>
	<meta
		name="description"
		content={$locale === 'fr'
			? 'CAA conçu pour durer, FreeSpeech CAA est une application CAA gratuite et open-source pour tous. Communiquez avec des symboles et du texte, et générez des voix IA ultra-réalistes gratuitement.'
			: 'AAC designed to last, FreeSpeech AAC is a free and open-source AAC app for everyone. Communicate with symbols and text, and generate ultra-realistic AI voices for free.'}
	/>
</svelte:head>

<div class="fixed left-0 top-0 z-40 w-screen border-b border-zinc-300 bg-zinc-100">
	<div class="mx-auto flex h-[60px] w-[90%] max-w-[1200px] items-center p-2">
		<img src="/favicon.png" class="mix-blend-multiply" width={40} alt="FreeSpeech" />
		<p class="text-lg font-semibold">FreeSpeech <span class="text-sm font-light">AAC</span></p>
		<div class="flex-1" />

		<!-- Language Selector -->
		<div class="mr-4 flex items-center gap-2">
			<button
				on:click={() => {
					locale.set('en');
					localStorage.setItem('locale', 'en');
				}}
				class={`px-2 py-1 rounded transition-colors ${
					$locale === 'en'
						? 'bg-blue-600 text-white'
						: 'text-zinc-600 hover:bg-zinc-200'
				}`}
			>
				EN
			</button>
			<span class="text-zinc-400">|</span>
			<button
				on:click={() => {
					locale.set('fr');
					localStorage.setItem('locale', 'fr');
				}}
				class={`px-2 py-1 rounded transition-colors ${
					$locale === 'fr'
						? 'bg-blue-600 text-white'
						: 'text-zinc-600 hover:bg-zinc-200'
				}`}
			>
				FR
			</button>
		</div>

		{#if data.user}
			<a
				class="ml-4 rounded-md border border-blue-600 bg-blue-600 p-1 px-3 text-blue-50 transition-all hover:bg-transparent hover:text-blue-600"
				href="/app/dashboard"
			>
				{$_('nav.goToApp')} <i class="bi bi-box-arrow-in-right" />
			</a>
		{:else}
			<a class="hover:underline" href="/login">{$_('nav.login')}</a>
			<a
				class="ml-4 rounded-md border border-blue-600 bg-blue-600 p-1 px-3 text-blue-50 transition-all hover:bg-transparent hover:text-blue-600"
				href="/register"
			>
				{$_('nav.createAccount')}
			</a>
		{/if}
	</div>
</div>

<main class="mt-[59px] flex min-h-screen flex-col bg-zinc-300">
	<div
		class="mx-auto flex w-[90%] max-w-[1200px] flex-1 flex-col border-x border-zinc-300 bg-zinc-100"
	>
		<!-- hero -->
		<div class="hero relative h-[300px]">
			<div
				class="absolute left-0 top-0 grid h-full w-full place-items-center bg-[rgba(255,255,255,0.5)]"
			>
				<h1 class="w-fit text-center text-4xl font-bold text-zinc-800">
					{$_('hero.title')} <span class="border-b-8 border-blue-500">{$_('hero.titleHighlight')}</span>.
				</h1>
			</div>
		</div>
		<!-- pitch -->
		<div
			class="flex flex-col items-center justify-center gap-8 border-b border-zinc-300 p-8 sm:flex-row sm:gap-16"
		>
			<div class="min-w-[160px] flex-col items-center justify-center">
				<img class="w-fit rounded-lg bg-white shadow-md" src="/favicon.png" width={150} alt="" />
				<p class="mt-4 text-center text-xl font-bold">FreeSpeech AAC</p>
			</div>
			<div class="flex max-w-[500px] flex-col gap-2 text-left">
				<p class="text-xl font-semibold">{$_('pitch.heading')}</p>
				<p>
					{$_('pitch.description')}
				</p>
			</div>
		</div>
		<!-- features -->
		<div class="flex flex-col gap-4 border-b border-zinc-300 p-8 text-lg">
			<h1 class="text-3xl font-bold">{$_('features.title')}</h1>
			<p>
				<span class="font-semibold">{$_('features.free.title')}</span> - {$_('features.free.description')}
			</p>
			<p>
				<span class="font-semibold">{$_('features.multiplatform.title')}</span> - {$_('features.multiplatform.description')}
			</p>
			<p>
				<span class="font-semibold">{$_('features.crossDevice.title')}</span> - {$_('features.crossDevice.description')}
			</p>
			<p>
				<span class="font-semibold">{$_('features.aiVoices.title')}</span> - {$_('features.aiVoices.description')}
			</p>
			<p>
				<span class="font-semibold">{$_('features.interface.title')}</span> - {$_('features.interface.description')}
			</p>
			<p>
				<span class="font-semibold">{$_('features.security.title')}</span> - {$_('features.security.description')}
			</p>
			<p class="text-zinc-400">
				{$_('features.coming.text')} <span class="italic">{$_('features.coming.label')}</span>
			</p>
			<p class="text-zinc-400">
				{$_('features.coming.symbols')} <span class="italic">{$_('features.coming.label')}</span>
			</p>
			<p class="text-zinc-400"
				>{$_('features.coming.projects')} <span class="italic">{$_('features.coming.label')}</span></p
			>
			<p class="text-zinc-400">
				{$_('features.coming.community')} <span class="italic">{$_('features.coming.label')}</span>
			</p>
			<p class="text-zinc-400">
				{$_('features.coming.offline')} <span class="italic">{$_('features.coming.label')}</span>
			</p>
			<p class="text-zinc-400">
				{$_('features.coming.enterprise')} <span class="italic">{$_('features.coming.label')}</span>
			</p>
		</div>
		<!-- Github -->
		<div
			class="flex flex-col items-center justify-center gap-4 border-b border-zinc-300 p-8 text-lg"
		>
			<a
				class="rounded-md border border-zinc-600 bg-zinc-900 p-2 px-3 text-zinc-50"
				href="https://github.com/merkie/freespeech"
				target="_blank"
			>
				<i class="bi bi-github mr-2" />{$_('footer.github')}</a
			>
			<a
				class="rounded-md border border-red-500 bg-red-600 p-2 px-3 text-red-50"
				href="https://github.com/sponsors/Merkie"
				target="_blank"
			>
				<i class="bi bi-heart mr-2" />{$_('footer.sponsor')}</a
			>
		</div>
		<!-- footer -->
		<div class="h-[100px]" />
	</div>
</main>

<style>
	.hero {
		background-image: url('/hero.jpg');
		background-size: cover;
		background-position: center;
	}
</style>
