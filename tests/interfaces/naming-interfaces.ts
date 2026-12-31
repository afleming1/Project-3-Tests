export interface NamingTestData {
    celestialObject: "planet" | "moon"
}

export interface MoonTestData extends NamingTestData {
    moonName: string
}

export interface PlanetTestData extends NamingTestData {
    planetName: string
}