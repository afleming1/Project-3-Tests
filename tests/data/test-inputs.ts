import type { DashboardTestData, DatabaseTestData, InvalidLoginTestData, LoginTestData, ReservedDatabaseTestData } from "./interfaces.js";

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

export const batman: LoginTestData = {
    username: "Batman",
    password: "Iamthenight1939"
};

export const superman: LoginTestData = {
    username: "Superman",
    password: "Iamop1938"
};

export const loginTestData: LoginTestData[] = [
    batman,
    superman
];

export const wrongPasswordTestData: InvalidLoginTestData[] = [
    {
        username: batman.username,
        password: superman.password,
        expectedAlert: "Incorrect password"
    },
    {
        username: superman.username,
        password: "",
        expectedAlert: "Incorrect password"
    },
    {
        username: batman.username,
        password: "password",
        expectedAlert: "Incorrect password"
    }
];

export const unregisteredLoginTestData: InvalidLoginTestData[] = [
    {
        username: "cbzoozoom7",
        password: batman.password,
        expectedAlert: "Unknown user"
    },
    {
        username: "EricTrainingRev",
        password: "validPassword123",
        expectedAlert: "Unknown user"
    }
];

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