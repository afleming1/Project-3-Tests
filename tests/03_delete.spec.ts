import { deleteTest } from "./fixtures/tests.js";
import { expect } from "@playwright/test";

deleteTest.describe("Delete Tests", () => {
    deleteTest.beforeEach(async ({ dashboard, login, page }) => {
        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs("Batman", "Iamthenight1939");
        await login.clickLoginButton();

        await expect(page).toHaveTitle("Home");

        await dashboard.waitForCelestialDisplayed("planet", "Earth");
    });

    deleteTest("Users are able to delete moons", async ({ dashboard }) => {
        const moonName = "DELETE THIS MOON";

        if (await dashboard.isCelestialDisplayed("moon", moonName)) {
            await dashboard.deleteCelestial("moon", moonName);
        }

        await dashboard.createMoon(moonName, "1");
        await dashboard.waitForCelestialDisplayed("moon", moonName);

        expect(await dashboard.isCelestialDisplayed("moon", moonName)).toBe(true);

        await dashboard.deleteCelestial("moon", moonName);

        expect(await dashboard.isCelestialDisplayed("moon", moonName)).toBe(false);
    });

    deleteTest("Users are able to delete planets", async ({ dashboard }) => {
        const planetName = "DELETE THIS PLANET";

        if (await dashboard.isCelestialDisplayed("planet", planetName)) {
            await dashboard.deleteCelestial("planet", planetName);
        }

        await dashboard.createPlanet(planetName);
        await dashboard.waitForCelestialDisplayed("planet", planetName);

        expect(await dashboard.isCelestialDisplayed("planet", planetName)).toBe(true);

        await dashboard.deleteCelestial("planet", planetName);

        expect(await dashboard.isCelestialDisplayed("planet", planetName)).toBe(false);
    });
});