import type { LoginTestData } from "./login-interfaces.js";

export interface DashboardTestData extends LoginTestData {
    ownPlanet: string,
    ownMoon: string,
    otherPlanet: string,
    otherMoon: string
}