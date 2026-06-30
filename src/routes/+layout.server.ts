import { PUBLIC_R2_URL } from '$env/static/public';

export const load = async ({ locals, request }) => {
	// Get locale from localStorage or browser preferences via cookies
	const acceptLanguage = request.headers.get('accept-language');
	let locale = 'en';

	if (acceptLanguage?.includes('fr')) {
		locale = 'fr';
	}

	return {
		media_uri: PUBLIC_R2_URL,
		user: locals.user,
		locale
	};
};
