import { test as base } from "@playwright/test";
import { DashboardPOM } from "../pom/dashboard.js";
import { LoginPOM } from "../pom/login.js";
import { RegistrationPOM } from "../pom/registration.js";
import type { DashboardFixtures, DatabaseFixtures, DeleteFixtures, LoginFixtures, NamingFixtures, PlanetMoonImageFixtures, RegistrationFixtures } from "./fixtures.js";

export const databaseTest = base.extend<DatabaseFixtures>({
    database: async ({}, use) => {
        const dbPath = "G:/Revature Stuff/Revature Projects/Project-3-Tests/planetarium.db";

        if (!dbPath || !dbPath.trim()) {
            throw new Error("Set PLANETARIUM_DB_PATH to the SQLite database used by the Planetarium application.");
        }

        const { default: Database } = await import("better-sqlite3");
        const database = new Database(dbPath, {
            readonly: true,
            fileMustExist: true
        });

        try {
            await use(database);
        } finally {
            database.close();
        }
    }
});

export const loginTest = base.extend<LoginFixtures>({
    login: async ({ page }, use) => {
        const loginPom = new LoginPOM(page);

        await use(loginPom);
    }
});

export const dashboardTest = loginTest.extend<DashboardFixtures>({
    dashboard: async ({ page }, use) => {
        const dashboardPom = new DashboardPOM(page);

        await use(dashboardPom);
    },

    db: async ({}, use) => {
        const dbPath = "G:/Revature Stuff/Revature Projects/Project-3-Tests/planetarium.db";

        if (!dbPath || !dbPath.trim()) {
            throw new Error("Set PLANETARIUM_DB_PATH to the SQLite database used by the Planetarium application.");
        }

        const { default: Database } = await import("better-sqlite3");
        const database = new Database(dbPath, {
            readonly: true,
            fileMustExist: true
        });

        try {
            await use(database);
        } finally {
            database.close();
        }
    }
});

export const deleteTest = dashboardTest.extend<DeleteFixtures>({
    delete: async ({ page }, use) => {
        const dashboardPom = new DashboardPOM(page);

        await use(dashboardPom);
    }
});

export const namingTest = dashboardTest.extend<NamingFixtures>({
    naming: async ({ page }, use) => {
        const dashboardPom = new DashboardPOM(page);

        await use(dashboardPom)
    }
});

export const planetMoonImageTest = dashboardTest.extend<PlanetMoonImageFixtures>({
    planetMoonImage: async ({ page }, use) => {
        const dashboardPom = new DashboardPOM(page);

        await use(dashboardPom);
    }
});

export const registrationTest = loginTest.extend<RegistrationFixtures>({
    registration: async ({ page }, use) => {
        const registrationPom = new RegistrationPOM(page);

        await use(registrationPom);
    }
});