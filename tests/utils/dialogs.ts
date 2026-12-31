import type { Page } from "@playwright/test";

export async function captureDialog(page: Page, action: () => Promise<void>) {
    const [result] = await Promise.all([
        page.waitForEvent("dialog").then(async dialog => {
            const result = {
                type: dialog.type(),
                message: dialog.message()
            };

            await dialog.accept();

            return result;
        }),

        action()
    ]);

    return result;
}