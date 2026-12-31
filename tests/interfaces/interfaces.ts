export interface DatabaseTestData {
    celestialObject: "planet" | "moon"
}

export interface ReservedDatabaseTestData extends DatabaseTestData {
    name: string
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