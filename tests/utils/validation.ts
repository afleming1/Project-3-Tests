import type { Database } from "better-sqlite3";

const MAX_NAME_LENGTH = 30;
const VALID_NAME_PATTERN = /^[a-zA-Z0-9 _-]+$/;
const RESERVED_NAMES: ReadonlySet<string> = new Set(["Earth", "Mars", "Luna", "Titan"]);

export function isValidName(celestialObject: string | null | undefined): boolean {
    if (!celestialObject) {
        return false;
    }

    const trimmedName = celestialObject.trim();

    return hasValidLength(trimmedName) && hasValidCharacters(trimmedName);
}

export function isUniqueName(celestialObject: string | null | undefined, existingNames: Iterable<string> | null | undefined): boolean {
    if (!isValidName(celestialObject)) {
        return false;
    }

    const trimmedName = celestialObject!.trim();

    if (isReservedName(trimmedName)) {
        return false;
    }

    if (!existingNames) {
        return true;
    }

    for (const existingName of existingNames) {
        if (existingName === trimmedName) {
            return false;
        }
    }

    return true;
}

export function isReservedName(celestialObject: string | null | undefined): boolean {
    if (!celestialObject) {
        return false;
    }

    return RESERVED_NAMES.has(celestialObject.trim());
}

export function doesCelestialObjectExist(db: Database, celestialObject: string, name: string): boolean {
    const validatedTableName = getTableNameForCelestialObject(celestialObject);
    const sql = `SELECT COUNT(*) as count FROM ${validatedTableName} WHERE name = ?`;

    const row = db.prepare(sql).get(name) as { count: number } | undefined;

    return row !== undefined && row.count > 0;
}

export function doesDuplicateNamesExist(db: Database, celestialObject: string): boolean {
    const validatedTableName = getTableNameForCelestialObject(celestialObject);
    const sql = `SELECT name FROM ${validatedTableName} GROUP BY name HAVING COUNT(*) > 1`;

    const row = db.prepare(sql).get();

    return row !== undefined;
}

function getTableNameForCelestialObject(celestialObject: string): string {
    switch (celestialObject) {
        case "planet":
            return "planets";
        case "moon":
            return "moons";
        default:
            throw new Error(`Unexpected celestial object: ${celestialObject}`);
    }
}

function hasValidLength(celestialObject: string): boolean {
    return celestialObject.length > 0 && celestialObject.length <= MAX_NAME_LENGTH;
}

function hasValidCharacters(celestialObject: string): boolean {
    return VALID_NAME_PATTERN.test(celestialObject);
}