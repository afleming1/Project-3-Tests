import { test as base } from "@playwright/test";
import type { DashboardFixtures } from "./interfaces.js";
import { DashboardPOM } from "../pom/dashboard.js";

export const dashboardTest = base.extend<DashboardFixtures>({
    dashboard: async ({ page }, use) => {
        const dashboardPom = new DashboardPOM(page);

        await use(dashboardPom);
    }
});