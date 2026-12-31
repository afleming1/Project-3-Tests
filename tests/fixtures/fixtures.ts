import type { DashboardPOM } from "../pom/dashboard.js";
import type { LoginPOM } from "../pom/login.js";
import type { Database } from "better-sqlite3";

export interface DatabaseFixtures {
    database: Database
}

export interface LoginFixtures {
    login: LoginPOM
}

export interface DashboardFixtures {
    dashboard: DashboardPOM,
    db: Database
}