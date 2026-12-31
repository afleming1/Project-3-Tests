import type { Locator, Page } from "@playwright/test";

export class RegistrationPOM {
    private readonly url: string = "http://localhost:8080/register";

    private usernameInput: Locator;
    private passwordInput: Locator;
    private createButton: Locator;
    private loginLink: Locator;

    constructor(private page: Page) {
        this.usernameInput = this.page.locator("#usernameInput");
        this.passwordInput = this.page.locator("#passwordInput");
        this.createButton = this.page.locator("input[value='Create']");
        this.loginLink = this.page.locator("a").first();
    }

    async navigateTo() {
        await this.page.goto(this.url);
    }

    async enterAccountInfo(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
    }

    async submit() {
        await this.createButton.click();
    }

    async clickLoginLink() {
        await this.loginLink.click();
    }
}