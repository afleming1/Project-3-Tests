import { registrationTest } from "./fixtures/tests.js";
import { invalidUsernameInvalidPasswordTestData, invalidUsernameValidPasswordTestData, preexistingUserTestData, validUsernameInvalidPasswordTestData, validUsernameValidPasswordTestData } from "./data/registration-inputs.js";
import { expect } from "@playwright/test";
import { captureDialog } from "./utils/dialogs.js";

registrationTest.describe("Registration Tests", () => {
    registrationTest.beforeEach(async ({ registration, page }) => {
        await registration.navigateTo();

        await expect(page).toHaveTitle("Account Creation");
    })

    validUsernameValidPasswordTestData.forEach((data) => {
        const { username, password, expectedAlert } = data;

        registrationTest(`Users can register with a valid username and password - ${username}`, async ({ registration, login, page }) => {
            await registration.enterAccountInfo(username, password);

            const alert = await captureDialog(page, () => registration.submit());

            expect(alert.type).toBe("alert");
            expect(alert.message).toBe(expectedAlert);

            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);
            await login.clickLoginButton();

            await expect(page).toHaveTitle("Home");
        });
    });

    validUsernameInvalidPasswordTestData.forEach((data, index) => {
        const { username, password, expectedAlert } = data;

        registrationTest(`Users cannot register with a valid username and invalid password - ${username} (Case ${index + 1})`, async ({ registration, login, page }) => {
            await registration.enterAccountInfo(username, password);

            const registrationAlert = await captureDialog(page, () => registration.submit());

            expect(registrationAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);

            const loginAlert = await captureDialog(page, () => login.clickLoginButton());

            expect(loginAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await expect(page).toHaveTitle(login.getTitle());
        });
    });

    invalidUsernameValidPasswordTestData.forEach((data, index) => {
        const { username, password, expectedAlert } = data;

        registrationTest(`Users cannot register with an invalid username and valid password - ${username} (Case ${index + 1})`, async ({ registration, login, page }) => {
            await registration.enterAccountInfo(username, password);

            const registrationAlert = await captureDialog(page, () => registration.submit());

            expect(registrationAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);

            const loginAlert = await captureDialog(page, () => login.clickLoginButton());

            expect(loginAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await expect(page).toHaveTitle(login.getTitle());
        });
    });

    invalidUsernameInvalidPasswordTestData.forEach((data, index) => {
        const { username, password, expectedAlert } = data;

        registrationTest(`Users cannot register with an invalid username and invalid password - ${username} (Case ${index + 1})`, async ({ registration, login, page }) => {
            await registration.enterAccountInfo(username, password);

            const registrationAlert = await captureDialog(page, () => registration.submit());

            expect(registrationAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);

            const loginAlert = await captureDialog(page, () => login.clickLoginButton());

            expect(loginAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await expect(page).toHaveTitle(login.getTitle());
        });
    });

    preexistingUserTestData.forEach((data, index) => {
        const { username, password, expectedAlert } = data;

        registrationTest(`Users cannot register with a preexisting username - ${username} (Case ${index + 1})`, async ({ registration, login, page }) => {
            await registration.enterAccountInfo(username, password);

            const registrationAlert = await captureDialog(page, () => registration.submit());

            expect(registrationAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await login.openLoginPage();
            await login.enterUsernameAndPasswordInputs(username, password);

            const loginAlert = await captureDialog(page, () => login.clickLoginButton());

            expect(loginAlert.type).toBe("alert");
            expect(registrationAlert.message).toBe(expectedAlert);

            await expect(page).toHaveTitle(login.getTitle());
        });
    });

    registrationTest("User can go to login page", async ({ registration, login, page }) => {
        await registration.clickLoginLink();

        await expect(page).toHaveTitle("Planetarium Login");
    });
});