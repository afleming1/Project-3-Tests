import { loginTest } from "./fixtures/tests.js";
import { expect } from "@playwright/test";
import { loginTestData, unregisteredLoginTestData, wrongPasswordTestData } from "./data/login-inputs.js";
import { captureDialog } from "./utils/dialogs.js";

loginTest.describe("Login Tests", () => {
    loginTest.beforeEach(async ({ login, page }) => {
        await login.openLoginPage();

        await expect(page).toHaveTitle(login.getTitle());
    });

    loginTestData.forEach((data) => {
        const { username, password } = data;

        loginTest(`Users can log in with their password - ${username}`, async ({ login, page }) => {
            await login.enterUsernameAndPasswordInputs(username, password);
            await login.clickLoginButton();

            await expect(page).toHaveTitle("Home");
        });
    });

    wrongPasswordTestData.forEach((data, index) => {
        const { username, password, expectedAlert } = data;

        loginTest(`Users cannot log in without their password - ${username} (case ${index + 1})`, async ({ login, page }) => {
            await login.enterUsernameAndPasswordInputs(username, password);

            const alert = await captureDialog(page, () => login.clickLoginButton());

            expect(alert.type).toBe("alert");
            expect(alert.message).toBe(expectedAlert);
        });
    });

    unregisteredLoginTestData.forEach((data) => {
        const { username, password, expectedAlert } = data;

        loginTest(`Unregistered users cannot log in - ${username}`, async ({ login, page }) => {
            await login.enterUsernameAndPasswordInputs(username, password);

            const alert = await captureDialog(page, () => login.clickLoginButton());

            expect(alert.type).toBe("alert");
            expect(alert.message).toBe(expectedAlert);
        });
    });

    loginTest("User clicks link to registration page", async ({ login, page }) => {
        await login.clickCreateAnAccountLink();

        await expect(page).toHaveTitle("Account Creation");
    });
});