export function isValidName(celestialObject: string | null | undefined): boolean {
    if (!celestialObject) {
        return false;
    }

    const trimmedLength = celestialObject.trim().length;

    return trimmedLength >= 1 && trimmedLength <= 30;
}