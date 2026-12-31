import { request } from "@playwright/test";

export default async function globalSetup() {
    console.log("[Setup] Resetting Planetarium Database...");

    const context = await request.newContext({
        baseURL: "http://localhost:8080",
        timeout: 10000
    });

    try {
        const response = await context.post("/reset");

        if (!response.ok()) {
            throw new Error(`Database Reset Failed: ${response.status()} ${response.statusText()}`);
        }

        console.log("[Setup] Planetarium Database Successfully Reset.");
    } finally {
        await context.dispose();
    }
}