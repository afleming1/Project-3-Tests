import type { DashboardPOM } from "../pom/dashboard.js";

export interface DashboardFixtures {
    dashboard: DashboardPOM
}

export interface DashboardTestData {
    type: string,
    name: string
}