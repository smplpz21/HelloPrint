import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	globalTimeout: 120000,
	timeout: 60000,
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	workers: process.env.CI ? 3 : undefined,

	reporter: 'html',
	use: {
		headless: false,
		baseURL: 'https://www.helloprint.com/en-ie/',
		trace: 'on',
		actionTimeout: 15000,
	},

	/* Configure projects for major browsers */
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
		},
	],
});
