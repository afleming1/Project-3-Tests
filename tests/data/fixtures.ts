import { test as base } from "@playwright/test";
import type { DashboardFixtures, DatabaseFixtures, LoginFixtures } from "./interfaces.js";
import { DashboardPOM } from "../pom/dashboard.js";
import { LoginPOM } from "../pom/login.js";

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