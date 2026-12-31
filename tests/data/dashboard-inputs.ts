import type { DashboardTestData } from "../interfaces/dashboard-interfaces.js";
import { batman, superman } from "./login-inputs.js";

export const dashboardTestData: DashboardTestData[] = [
    {
        ...batman,
        ownPlanet: "Earth",
        ownMoon: "Luna",
        otherPlanet: "Mars",
        otherMoon: "Titan"
    },
    {
        ...superman,
        ownPlanet: "Mars",
        ownMoon: "Titan",
        otherPlanet: "Earth",
        otherMoon: "Luna"
    }
];