import type { DashboardPOM } from "../pom/dashboard.js";
import type { LoginPOM } from "../pom/login.js";
import type { Database } from "better-sqlite3";

export interface LoginFixtures {
    login: LoginPOM
}

export interface DashboardFixtures {
    dashboard: DashboardPOM,
    db: Database
}

export interface LoginTestData {
    username: string,
    password: string
}

export interface InvalidLoginTestData extends LoginTestData {
    expectedAlert: string
}

export interface DashboardTestData extends LoginTestData {
    ownPlanet: string,
    ownMoon: string,
    otherPlanet: string,
    otherMoon: string
}