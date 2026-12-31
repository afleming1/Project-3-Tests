import { deleteTest } from "./fixtures/tests.js";
import { expect } from "@playwright/test";

deleteTest.describe("Delete Tests", () => {
    deleteTest("Delete planet tests", async ({ dashboard, login }) => {
        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs("Batman", "Iamthenight1939");
        await login.clickLoginButton();

        await dashboard.waitForCelestialDisplayed("planet", "Earth");

        if (await dashboard.isCelestialDisplayed("planet", "Delete this planet")) {
            await dashboard.deleteCelestial("planet", "Delete this planet");
        }

        await dashboard.createPlanet("Delete this planet");
        await dashboard.waitForCelestialDisplayed("planet", "Delete this planet");

        expect(dashboard.isCelestialDisplayed("planet", "Delete this planet"));
    });

    deleteTest("Delete moon tests", async ({ dashboard, login }) => {
        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs("Batman", "Iamthenight1939");
        await login.clickLoginButton();

        await dashboard.waitForCelestialDisplayed("planet", "Earth");

        if (await dashboard.isCelestialDisplayed("moon", "Delete this moon")) {
            await dashboard.deleteCelestial("moon", "Delete this moon");
        }

        await dashboard.createMoon("Delete this moon", "1");
        await dashboard.waitForCelestialDisplayed("moon", "Delete this moon");

        expect(dashboard.isCelestialDisplayed("moon", "Delete this moon"));
    });
});