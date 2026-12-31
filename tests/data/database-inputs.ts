import type { DatabaseTestData, ReservedDatabaseTestData } from "../interfaces/database-interfaces.js";

export const reservedDatabaseTestData: ReservedDatabaseTestData[] = [
    {
        celestialObject: "planet",
        name: "Earth"
    },
    {
        celestialObject: "planet",
        name: "Mars"
    },
    {
        celestialObject: "moon",
        name: "Luna"
    },
    {
        celestialObject: "moon",
        name: "Titan"
    }
];

export const duplicateDatabaseTestData: DatabaseTestData[] = [
    {
        celestialObject: "planet"
    },
    {
        celestialObject: "moon"
    }
];