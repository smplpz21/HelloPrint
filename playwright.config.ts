import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	globalTimeout: 120000,
	timeout: 60000,
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	workers: process.env.CI ? 6 : undefined,

	reporter: 'html',
	use: {
		headless: false,
		trace: 'on',
		actionTimeout: 30000,
	},

	/* Configure projects for major browsers */
	projects: [
		{
			name: 'IE',
			use: {
				...devices['Desktop Chrome'],
				baseURL: 'https://www.helloprint.com/en-ie/',
			},
		},
		{
			name: 'ES',
			use: {
				...devices['Desktop Chrome'],
				baseURL: 'https://www.helloprint.com/es-es/',
			},
		},
	],
});
