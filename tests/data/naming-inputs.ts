import type { MoonTestData, PlanetTestData } from "../interfaces/naming-interfaces.js";

export const validMoonNames: MoonTestData[] = [
    {
        celestialObject: "moon",
        moonName: "j"
    },
    {
        celestialObject: "moon",
        moonName: "Happy moon long name 12345678"
    },
    {
        celestialObject: "moon",
        moonName: "Moon_123"
    },
    {
        celestialObject: "moon",
        moonName: "Moon-123"
    },
    {
        celestialObject: "moon",
        moonName: "Moon 123"
    },
    {
        celestialObject: "moon",
        moonName: "MOON_name-123"
    },
];

export const invalidMoonNames: MoonTestData[] = [
    {
        celestialObject: "moon",
        moonName: ""
    },
    {
        celestialObject: "moon",
        moonName: "Sad moon name too long 123456789"
    },
    {
        celestialObject: "moon",
        moonName: "Moon!"
    },
    {
        celestialObject: "moon",
        moonName: "Moon@123"
    },
];

export const globallyUniqueMoonNames: MoonTestData[] = [
    {
        celestialObject: "moon",
        moonName: "Luna"
    },
    {
        celestialObject: "moon",
        moonName: "Luna"
    }
];

export const validPlanetNames: PlanetTestData[] = [
    {
        celestialObject: "planet",
        planetName: "j"
    },
    {
        celestialObject: "planet",
        planetName: "Happy planet long name 123456"
    },
    {
        celestialObject: "planet",
        planetName: "Planet_123"
    },
    {
        celestialObject: "planet",
        planetName: "Planet-123"
    },
    {
        celestialObject: "planet",
        planetName: "Planet 123"
    },
    {
        celestialObject: "planet",
        planetName: "PLANET_name-123"
    }
];

export const invalidPlanetNames: PlanetTestData[] = [
    {
        celestialObject: "planet",
        planetName: ""
    },
    {
        celestialObject: "planet",
        planetName: "Sad planet name too long 1234567"
    },
    {
        celestialObject: "planet",
        planetName: "Planet!"
    },
    {
        celestialObject: "planet",
        planetName: "Planet@123"
    }
];

export const globallyUniquePlanetNames: PlanetTestData[] = [
    {
        celestialObject: "planet",
        planetName: "Earth"
    },
    {
        celestialObject: "planet",
        planetName: "Mars"
    }
];