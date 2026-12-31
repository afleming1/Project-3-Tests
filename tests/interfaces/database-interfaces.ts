export interface DatabaseTestData {
    celestialObject: "planet" | "moon"
}

export interface ReservedDatabaseTestData extends DatabaseTestData {
    name: string
}