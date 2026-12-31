import type { DashboardPOM } from "../pom/dashboard.js";
import type { LoginPOM } from "../pom/login.js";
import type { Database } from "better-sqlite3";
import type { RegistrationPOM } from "../pom/registration.js";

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

export interface DeleteFixtures {
    delete: DashboardPOM
}

export interface NamingFixtures {
    naming: DashboardPOM
}

export interface RegistrationFixtures {
    registration: RegistrationPOM
}