import type { Locator, Page } from "@playwright/test";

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
        this.greeting = this.page.getByRole("heading");
        this.logoutButton = this.page.getByRole("button", { name: "Logout" });
        this.locationSelect = this.page.getByRole("combobox");
        this.deleteInput = this.page.getByRole("textbox", { name: "name for celestial body to be deleted" });
        this.deleteButton = this.page.getByRole("button", { name: "Delete" });
        this.celestialTable = this.page.getByRole("table");
        this.moonName = this.page.getByRole("textbox", { name: "Enter Moon Name" });
        this.planetName = this.page.getByRole("textbox", { name: "Enter Planet Name" });
        this.orbitedPlanet = this.page.getByRole("textbox", { name: "Enter Orbited Planet Id" });
        this.imageInput = this.page.getByRole("button", { name: "Choose File" });
        this.submitButton = this.page.getByRole("button", { name: "Submit Moon" });
    }

    async goToPlanetariumHome() {
        await this.page.goto(this.url);
    }

    async isOnDashboard(): Promise<boolean> {
        return (await this.page.title()) === "Home";
    }

    async getGreeting() {
        await this.greeting.textContent();
    }

    async logout() {
        await this.logoutButton.click();
    }

    async selectType(type: string) {
        await this.locationSelect.selectOption(type);
    }

    async deleteCelestial(type: string, name: string) {
        await this.selectType(type);
        await this.deleteInput.clear();
        await this.deleteInput.fill(name);
        await this.deleteButton.click();
        await this.celestialGone(type, name);
    }

    async submit() {
        await this.submitButton.click();
    }

    async createMoon(moonName: string, orbitedPlanetId: string) {

    }

    async celestialGone(type: string, name: string) {
        await this.isCelestialDisplayed(type, name);
    }

    async isCelestialDisplayed(type: string, name: string): Promise<boolean> {
        try {
            const table = this.page.getByRole("table");
            const rows = await table.locator("tr").all();

            for (const row of rows) {
                const cells = row.locator("td");

                if ((await cells.count() >= 3)) {
                    const cellType = (await cells.nth(0).textContent())?.trim();
                    const cellName = (await cells.nth(2).textContent())?.trim();

                    if (cellType === type && cellName === name) {
                        return true;
                    }
                }
            }

            return false;
        } catch {
            return false;
        }
    }
}