import { dashboardTest } from "./data/dashboard-fixtures.js";

dashboardTest.describe("Dashboard Tests", () => {
    dashboardTest.beforeEach(async ({ dashboard }) => {
        await dashboard.goToPlanetariumHome();
    });

    dashboardTest("Users who are not logged in cannot reach the dashboard", async ({ dashboard, page }) => {
        await dashboard.goToPlanetariumHome();

        if (await dashboard.isOnDashboard()) {
            await dashboard.logout();
        }
    });

    dashboardTest("User navigates to the dashboard", async ({ dashboard, page }) => {
        await dashboard.goToPlanetariumHome();
    });
});