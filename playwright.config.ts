import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    globalSetup: './tests/setup.ts',

    fullyParallel: false,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : 1,

    reporter: 'html',

    use: {
        baseURL: "http://localhost:8080",

        screenshot: "only-on-failure",
        trace: 'retain-on-failure',

        actionTimeout: 2000
    },

    projects: [
        /*{
            name: 'chromium',
            use: { ...devices['Desktop Chrome'], headless: true },
        },*/

        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"],
                channel: "chrome",
                headless: false
            }
        }

        /*{
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },

        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },*/

        /* Test against mobile viewports. */
        // {
        //   name: 'Mobile Chrome',
        //   use: { ...devices['Pixel 5'] },
        // },
        // {
        //   name: 'Mobile Safari',
        //   use: { ...devices['iPhone 12'] },
        // },

        /* Test against branded browsers. */
        // {
        //   name: 'Microsoft Edge',
        //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
        // {
        //   name: 'Google Chrome',
        //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        // },
    ],

    webServer: {
        command: [
            "java -jar Planetarium.jar",
            "--database-url jdbc:sqlite:planetarium.db",
            "--planetarium-url localhost:8080",
            "--environment test"
        ].join(" "),

        url: "http://localhost:8080",
        timeout: 30000,

        reuseExistingServer: false,

        stdout: "pipe",
        stderr: "pipe"
    }
});
