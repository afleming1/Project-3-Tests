import type { RegistrationTestData } from "../interfaces/registration-interfaces.js";

export const validUsernameValidPasswordTestData: RegistrationTestData[] = [
    {
        username: "U_3r-",
        password: "Pass5",
        expectedAlert: "Account created successfully"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Account created successfully"
    },
    {
        username: "user1",
        password: "Pass5",
        expectedAlert: "Account created successfully"
    }
]

export const validUsernameInvalidPasswordTestData: RegistrationTestData[] = [
    {
        username: "U_3r-",
        password: "5ass",
        expectedAlert: "Invalid password"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-",
        password: "5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid password"
    },
    {
        username: "user1",
        password: "Pass5Pass5Pass5Pass5Pass5000000",
        expectedAlert: "Invalid password"
    },
    {
        username: "U_3r-",
        password: "Uddrd",
        expectedAlert: "Invalid password"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-",
        password: "5ass",
        expectedAlert: "Invalid password"
    },
    {
        username: "user1",
        password: "5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid password"
    },
    {
        username: "U_3r-",
        password: "Uddrd",
        expectedAlert: "Invalid password"
    }
]

export const invalidUsernameValidPasswordTestData: RegistrationTestData[] = [
    {
        username: "U_3r",
        password: "Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r/",
        password: "Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "4_3rdgfds",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c",
        password: "Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r/",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "4_3rdgfds",
        password: "Pass5",
        expectedAlert: "Invalid username"
    }
]

export const invalidUsernameInvalidPasswordTestData: RegistrationTestData[] = [
    {
        username: "U_3r",
        password: "5ass",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c",
        password: "5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r/",
        password: "Pass5Pass5Pass5Pass5Pass5000000",
        expectedAlert: "Invalid username"
    },
    {
        username: "4_3rdgfds",
        password: "Uddrd",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r",
        password: "5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r-U_3r-U_3r-U_3r-U_3r-U_3r-c",
        password: "Pass5Pass5Pass5Pass5Pass5000000",
        expectedAlert: "Invalid username"
    },
    {
        username: "U_3r/",
        password: "Uddrd",
        expectedAlert: "Invalid username"
    },
    {
        username: "4_3rdgfds",
        password: "5ass",
        expectedAlert: "Invalid username"
    },
]

export const preexistingUserTestData: RegistrationTestData[] = [
    {
        username: "Batman",
        password: "Pass5",
        expectedAlert: ""
    },
    {
        username: "Superman",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: ""
    },
    {
        username: "Batman",
        password: "Pass5Pass5Pass5Pass5Pass5Pass5",
        expectedAlert: ""
    },
    {
        username: "Superman",
        password: "Pass5",
        expectedAlert: ""
    }
]