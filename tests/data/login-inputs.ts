import type { InvalidLoginTestData, LoginTestData } from "../interfaces/login-interfaces.js";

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