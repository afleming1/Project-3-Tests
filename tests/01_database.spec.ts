import { databaseTest } from "./fixtures/tests.js";
import { duplicateDatabaseTestData, reservedDatabaseTestData } from "./data/database-inputs.js";
import { expect } from "@playwright/test";
import * as Validation from "./utils/validation.js";

databaseTest.describe("Database Tests", () => {
    reservedDatabaseTestData.forEach((data) => {
        const { celestialObject, name } = data;

        databaseTest(`Reserved ${celestialObject} ${name} should exist in the database`, async ({ database }) => {
            expect(Validation.doesCelestialObjectExist(database, celestialObject, name)).toBe(true);
        });
    })

    duplicateDatabaseTestData.forEach((data) => {
        const { celestialObject } = data;

        databaseTest(`${celestialObject} names should not be duplicated in the seeded database`, async ({ database }) => {
            expect(Validation.doesDuplicateNamesExist(database, celestialObject)).toBe(false);
        });
    });
});