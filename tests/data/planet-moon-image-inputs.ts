import type { PlanetMoonImageTestData } from "../interfaces/planet-moon-image-interfaces.js";

export const planetFiles: PlanetMoonImageTestData[] = [
    {
        filename: "valid_photo.jpeg",
        expectedOutcome: "success"
    },
    {
        filename: "valid_icon.png",
        expectedOutcome: "success"
    },
    {
        filename: "tiger.jpg",
        expectedOutcome: "success"
    },
    {
        filename: "animated.gif",
        expectedOutcome: "rejected"
    },
    {
        filename: "document.txt",
        expectedOutcome: "rejected"
    }
];

export const moonFiles: PlanetMoonImageTestData[] = [
    {
        filename: "valid_photo.jpeg",
        expectedOutcome: "success"
    },
    {
        filename: "valid_icon.png",
        expectedOutcome: "success"
    },
    {
        filename: "tiger.jpg",
        expectedOutcome: "success"
    },
    {
        filename: "animated.gif",
        expectedOutcome: "rejected"
    },
    {
        filename: "document.txt",
        expectedOutcome: "rejected"
    }
];