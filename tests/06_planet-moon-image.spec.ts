import { planetMoonImageTest } from "./fixtures/tests.js";
import { expect } from "@playwright/test";
import { moonFiles, planetFiles } from "./data/planet-moon-image-inputs.js";
import * as path from "node:path";
import { randomUUID } from "node:crypto";

planetMoonImageTest.describe("Planet Moon Image Tests", () => {
    planetMoonImageTest.beforeEach(async ({ login, page }) => {
        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs("Batman", "Iamthenight1939");
        await login.clickLoginButton();

        await expect(page).toHaveTitle("Home");
    });

    planetFiles.forEach((data) => {
        const { filename, expectedOutcome } = data;

        planetMoonImageTest(`Adding a planet with an image file - ${filename} (${expectedOutcome})`, async ({ dashboard }) => {
            await dashboard.selectType("planet");

            const planetName = generateUniqueName("Planet");
            const relativePath = path.resolve(process.cwd(), "tests/data/images", filename);

            await dashboard.createPlanet(planetName, relativePath);

            if (expectedOutcome === "success") {
                await dashboard.waitForCelestialDisplayed("planet", planetName);

                await expect.poll(() => dashboard.isCelestialImageDisplayed("planet", planetName)).toBe(true);
            } else {
                expect(await dashboard.wasCelestialAdded("planet", planetName)).toBe(false);
            }
        });
    });

    moonFiles.forEach((data) => {
        const { filename, expectedOutcome } = data;

        planetMoonImageTest(`Adding a moon with an image file - ${filename} (${expectedOutcome})`, async ({ dashboard }) => {
            await dashboard.selectType("moon");

            const moonName = generateUniqueName("Moon");
            const relativePath = path.resolve(process.cwd(), "tests/data/images", filename);

            await dashboard.createMoon(moonName, "1", relativePath);

            if (expectedOutcome === "success") {
                await dashboard.waitForCelestialDisplayed("moon", moonName);

                await expect.poll(() => dashboard.isCelestialImageDisplayed("moon", moonName)).toBe(true);
            } else {
                expect(await dashboard.wasCelestialAdded("moon", moonName)).toBe(false);
            }
        });
    });

    planetMoonImageTest("Adding a planet without an image file", async ({ dashboard }) => {
        await dashboard.selectType("planet");

        const planetName = generateUniqueName("Planet");

        await dashboard.createPlanet(planetName);
        await dashboard.waitForCelestialDisplayed("planet", planetName);

        expect(await dashboard.isCelestialDisplayed("planet", planetName)).toBe(true);
    });

    planetMoonImageTest("Adding a moon without an image file", async ({ dashboard }) => {
        await dashboard.selectType("moon");

        const moonName = generateUniqueName("Moon");

        await dashboard.createMoon(moonName, "1");
        await dashboard.waitForCelestialDisplayed("moon", moonName);

        expect(await dashboard.isCelestialDisplayed("moon", moonName)).toBe(true);
    });
});

function generateUniqueName(prefix: string): string {
    return `${prefix}_${randomUUID().substring(0, 8)}`;
}