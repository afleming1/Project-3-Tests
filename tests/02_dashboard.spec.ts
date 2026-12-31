import { dashboardTest } from "./fixtures/tests.js";
import { expect } from "@playwright/test";
import { dashboardTestData } from "./data/dashboard-inputs.js";
import { batman } from "./data/login-inputs.js";
import { captureDialog } from "./utils/dialogs.js";
import * as Validation from "./utils/validation.js";


dashboardTest.describe("Dashboard Tests", () => {
    dashboardTest("Users who are not logged in cannot reach the dashboard", async ({ dashboard, login, page }) => {
        await dashboard.goToPlanetariumHome();

        if (await dashboard.isOnDashboard()) {
            await dashboard.logout();

            await expect(page).toHaveTitle(login.getTitle());
        }

        await dashboard.goToPlanetariumHome();

        await expect(page).toHaveTitle(login.getTitle());
    });

    dashboardTestData.forEach((data) => {
        const { username, password, ownPlanet, ownMoon, otherPlanet, otherMoon } = data;

        dashboardTest(`Users only see their own planets and moons on the dashboard - ${username}`, async ({ dashboard, login, page }) => {
            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);
            await login.clickLoginButton();

            await expect(page).toHaveTitle("Home");
            await expect.poll(() => dashboard.getGreeting()).toContain(username);

            await dashboard.waitForCelestialDisplayed("planet", ownPlanet);
            await dashboard.waitForCelestialDisplayed("moon", ownMoon);

            await dashboard.waitForCelestialGone("planet", otherPlanet);
            await dashboard.waitForCelestialGone("moon", otherMoon);
        });
    });

    dashboardTest("Users cannot delete another user's moons", async ({ dashboard, login, page, db }) => {
        const { username, password } = batman;

        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs(username, password);
        await login.clickLoginButton();

        await expect(page).toHaveTitle("Home");

        expect(Validation.doesCelestialObjectExist(db, "moon", "Titan")).toBe(true);

        const alert = await captureDialog(page, () => dashboard.tryDeleteCelestial("moon", "Titan"));

        expect(alert.type).toBe("alert");
        expect(alert.message).toBe("Invalid moon name");

        expect(Validation.doesCelestialObjectExist(db, "moon", "Titan")).toBe(true);
    });

    dashboardTest("Users can log out from the dashboard", async ({ dashboard, login, page }) => {
        const { username, password } = batman;

        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs(username, password);
        await login.clickLoginButton();

        await expect(page).toHaveTitle("Home");

        await dashboard.logout();

        await expect(page).toHaveTitle(login.getTitle());
    });
});