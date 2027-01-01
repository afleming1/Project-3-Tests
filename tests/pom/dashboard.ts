import { expect, type Locator, type Page } from "@playwright/test";
import * as Validation from "../utils/validation.js";
import * as path from "node:path";

export class DashboardPOM {
    private readonly url: string = "http://localhost:8080/planetarium";

    private greeting: Locator;
    private logoutButton: Locator;
    private locationSelect: Locator;
    private deleteInput: Locator;
    private deleteButton: Locator;
    private celestialTable: Locator;
    private moonName: Locator;
    private planetName: Locator;
    private orbitedPlanet: Locator;
    private imageInput: Locator;
    private submitButton: Locator;

    constructor(private page: Page) {
        this.greeting = this.page.locator("#greeting");
        this.logoutButton = this.page.locator("#logoutButton");
        this.locationSelect = this.page.locator("#locationSelect");
        this.deleteInput = this.page.locator("#deleteInput");
        this.deleteButton = this.page.locator("#deleteButton");
        this.celestialTable = this.page.locator("#celestialTable");
        this.moonName = this.page.locator("#moonNameInput");
        this.planetName = this.page.locator("#planetNameInput");
        this.orbitedPlanet = this.page.locator("#orbitedPlanetInput");
        this.imageInput = this.page.locator("#inputContainer input[type='file']");
        this.submitButton = this.page.locator("#inputContainer .submit-button");
    }

    async goToPlanetariumHome() {
        await this.page.goto(this.url);
    }

    async isOnDashboard(): Promise<boolean> {
        return (await this.page.title()) === "Home";
    }

    async getGreeting() {
        return await this.greeting.innerText();
    }

    async logout() {
        await this.logoutButton.click();
    }

    async selectType(type: string) {
        await this.locationSelect.selectOption(type);
    }

    async deleteCelestial(type: string, name: string) {
        await this.tryDeleteCelestial(type, name);
        await this.waitForCelestialGone(type, name);
    }

    async tryDeleteCelestial(type: string, name: string) {
        await this.selectType(type);
        await this.deleteInput.fill(name);
        await this.deleteButton.click();
    }

    async submit() {
        await this.submitButton.click();
    }

    async isCelestialDisplayed(type: string, name: string): Promise<boolean> {
        return (await this.celestialRow(type, name).count()) > 0;
    }

    async isCelestialImageDisplayed(type: string, name: string): Promise<boolean> {
        const rows = await this.celestialTable.locator("tr").all();

        for (const row of rows) {
            const cells = row.locator("td");

            if ((await cells.count() >= 5)) {
                const cellType = (await cells.nth(0).textContent())?.trim();
                const cellName = (await cells.nth(2).textContent())?.trim();

                if (cellType === type && cellName === name) {
                    const images = cells.nth(4).locator("img");

                    if ((await images.count() === 0)) {
                        return false;
                    }

                    const img = images.first();
                    const src = await img.getAttribute("src");
                    const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);

                    return Boolean(src && src.trim().length > 0 && naturalWidth > 0);
                }
            }
        }

        return false;
    }

    async createMoon(moonName: string, orbitedPlanetId: string, relativePath?: string) {
        await this.selectType("moon");

        await this.moonName.fill(moonName);
        await this.orbitedPlanet.fill(orbitedPlanetId);

        await expect(this.moonName).toHaveValue(moonName);
        await expect(this.orbitedPlanet).toHaveValue(orbitedPlanetId);

        if (relativePath != null && relativePath.trim().length > 0) {
            const absolutePath = path.resolve(relativePath);

            await this.imageInput.setInputFiles(absolutePath);
        }

        await this.submitButton.click();
    }

    async createPlanet(planetName: string, relativePath?: string) {
        await this.selectType("planet");

        await this.planetName.fill(planetName);

        await expect(this.planetName).toHaveValue(planetName);

        if (relativePath != null && relativePath.trim().length > 0) {
            const absolutePath = path.resolve(relativePath);

            await this.imageInput.setInputFiles(absolutePath);
        }

        await this.submitButton.click();
    }

    async waitForCelestialDisplayed(type: string, name: string) {
        await expect(this.celestialTable).toBeVisible();
        await expect(this.celestialRow(type, name).first()).toBeVisible();
    }

    async waitForCelestialGone(type: string, name: string) {
        await expect(this.celestialTable).toBeVisible();
        await expect(this.celestialRow(type, name)).toHaveCount(0);
    }

    async celestialGone(type: string, name: string) {
        await this.waitForCelestialGone(type, name);
    }

    async isMoonNameValid(moonName: string): Promise<boolean> {
        return Validation.isValidName(moonName);
    }

    async isMoonNameUnique(moonName: string, existingNames: Set<string>): Promise<boolean> {
        return Validation.isUniqueName(moonName, existingNames);
    }

    async isOwnedByPlanet(moonOrbitedPlanet: string, expectedPlanet: string): Promise<boolean> {
        if (moonOrbitedPlanet === null || expectedPlanet === null) {
            return false;
        }

        return moonOrbitedPlanet.trim() === expectedPlanet.trim();
    }

    async isPlanetNameValid(planetName: string): Promise<boolean> {
        return Validation.isValidName(planetName);
    }

    async isPlanetNameUnique(planetName: string, existingNames: Set<string>): Promise<boolean> {
        return Validation.isUniqueName(planetName, existingNames);
    }

    async isOwnedByUser(planetOwner: string, expectedUser: string): Promise<boolean> {
        if (planetOwner === null || expectedUser === null) {
            return false;
        }

        return planetOwner.trim() === expectedUser.trim();
    }

    async wasCelestialAdded(type: string, name: string): Promise<boolean> {
        await expect(this.celestialTable).toBeVisible();

        try {
            await this.celestialRow(type, name).first().waitFor({
                state: "attached",
                timeout: 2000
            });

            return true;
        } catch (error) {
            if (error instanceof Error && error.name === "TimeoutError") {
                await expect(this.celestialTable).toBeVisible();

                return false;
            }

            throw error;
        }
    }

    private celestialRow(type: string, name: string): Locator {
        return this.celestialTable.locator("tr")
            .filter({
                has: this.page.locator("td:nth-child(1)").filter({ hasText: this.exactText(type) })
            })
            .filter({
                has: this.page.locator("td:nth-child(3)").filter({ hasText: this.exactText(name) })
            });
    }

    private exactText(value: string): RegExp {
        const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        return new RegExp(`^\\s*${escaped}\\s*$`);
    }
}