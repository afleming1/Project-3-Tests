import { namingTest } from "./fixtures/tests.js";
import { reservedMoonNames, invalidMoonNames, validMoonNames, validPlanetNames, invalidPlanetNames, reservedPlanetNames } from "./data/naming-inputs.js";
import { expect } from "@playwright/test";

namingTest.describe("Naming Tests", () => {
    namingTest.beforeEach(async ({ login, page }) => {
        await login.openLoginPage();
        await login.enterUsernameAndPasswordInputs("Batman", "Iamthenight1939");
        await login.clickLoginButton();

        await expect(page).toHaveTitle("Home");
    });

    validMoonNames.forEach((data) => {
        const { moonName } = data;

        namingTest(`Moon names should be valid - ${moonName}`, async ({ naming }) => {
            expect(await naming.isMoonNameValid(moonName)).toBe(true);
        });
    });

    invalidMoonNames.forEach((data) => {
        const { moonName } = data;

        namingTest(`Invalid moon names should be ignored - ${JSON.stringify(moonName)}`, async ({ naming }) => {
            expect(await naming.isMoonNameValid(moonName)).toBe(false);
        });
    });

    namingTest("Moon names should be globally unique across all users", async ({ naming }) => {
        const existingMoonNames = new Set<string>(["Europa"]);

        const actualValidationResult = await naming.isMoonNameUnique("Europa", existingMoonNames);

        expect(actualValidationResult).toBe(false);
    });

    reservedMoonNames.forEach((data) => {
        const { moonName } = data;

        namingTest(`Reserved seed moon names should not be claimable by new users - ${moonName}`, async ({ naming }) => {
            const existingMoonNames = new Set<string>();

            expect(await naming.isMoonNameUnique(moonName, existingMoonNames)).toBe(false);
        });
    });

    namingTest("Moon names should be unique", async ({ naming }) => {
        const existingMoonNames = new Set<string>(["Luna"]);

        expect(await naming.isMoonNameUnique("Europa", existingMoonNames)).toBe(true);
    });

    namingTest("Duplicate moon names should be invalid", async ({ naming }) => {
        const existingMoonNames = new Set<string>(["Luna"]);

        expect(await naming.isMoonNameUnique("Luna", existingMoonNames)).toBe(false);
    });

    namingTest("Moons should be owned by the planet they are associated with", async ({ naming }) => {
        const associatedPlanet = "Earth";
        const moonOrbitedPlanet = "Earth";

        expect(await naming.isOwnedByPlanet(moonOrbitedPlanet, associatedPlanet)).toBe(true);
    });

    namingTest("Moons should not be owned by a different planet", async ({ naming }) => {
        const associatedPlanet = "Earth";
        const moonOrbitedPlanet = "Mars";

        expect(await naming.isOwnedByPlanet(moonOrbitedPlanet, associatedPlanet)).toBe(false);
    });

    validPlanetNames.forEach((data) => {
        const { planetName } = data;

        namingTest(`Planet names should be valid - ${planetName}`, async ({ naming }) => {
            expect(await naming.isPlanetNameValid(planetName)).toBe(true);
        });
    });

    invalidPlanetNames.forEach((data) => {
        const { planetName } = data;

        namingTest(`Invalid planet names should be ignored - ${JSON.stringify(planetName)}`, async ({ naming }) => {
            expect(await naming.isPlanetNameValid(planetName)).toBe(false);
        });
    });

    namingTest("Planet names should be globally unique across all users", async ({ naming }) => {
        const existingPlanetNames = new Set<string>(["Kepler"]);

        const actualValidationResult = await naming.isPlanetNameUnique("Kepler", existingPlanetNames);

        expect(actualValidationResult).toBe(false);
    });

    reservedPlanetNames.forEach((data) => {
        const { planetName } = data;

        namingTest(`Reserved seed planet names should not be claimable by new users - ${planetName}`, async ({ naming }) => {
            const existingPlanetNames = new Set<string>();

            expect(await naming.isPlanetNameUnique(planetName, existingPlanetNames)).toBe(false);
        });
    });

    namingTest("Planet names should be unique", async ({ naming }) => {
        const existingPlanetNames = new Set<string>(["Earth"]);

        expect(await naming.isPlanetNameUnique("Mars", existingPlanetNames)).toBe(false);
    });

    namingTest("Duplicate planet names should be invalid", async ({ naming }) => {
        const existingPlanetNames = new Set<string>(["Earth"]);

        expect(await naming.isPlanetNameUnique("Earth", existingPlanetNames)).toBe(false);
    });

    namingTest("Planets should be owned by the user that added them", async ({ naming }) => {
        const associatedUser = "user1";
        const planetOwner = "user1";

        expect(await naming.isOwnedByUser(planetOwner, associatedUser)).toBe(true);
    });

    namingTest("Planets should not be owned by a different user", async ({ naming }) => {
        const associatedUser = "user1";
        const planetOwner = "user2";

        expect(await naming.isOwnedByUser(planetOwner, associatedUser)).toBe(false);
    });
});