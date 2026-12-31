import { expect, type Locator, type Page } from "@playwright/test";

export class LoginPOM {
    private readonly url: string = "http://localhost:8080";
    private readonly title: string = "Planetarium Login";

    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private createAnAccountLink: Locator;

    constructor(private page: Page) {
        this.usernameInput = this.page.locator("#usernameInput");
        this.passwordInput = this.page.locator("#passwordInput");
        this.loginButton = this.page.locator("input[type='submit'][value='Login']");
        this.createAnAccountLink = this.page.locator("a").first();
    }

    getTitle(): string {
        return this.title;
    }

    async openLoginPage() {
        await this.page.goto(this.url);
    }

    async clickCreateAnAccountLink() {
        await this.createAnAccountLink.click();
    }

    async enterUsernameAndPasswordInputs(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async waitForPageToChange() {
        await expect(this.page).not.toHaveTitle(this.title);
    }
}