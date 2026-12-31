export interface LoginTestData {
    username: string,
    password: string
}

export interface InvalidLoginTestData extends LoginTestData {
    expectedAlert: string
}