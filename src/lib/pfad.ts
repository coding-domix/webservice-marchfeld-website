// Basis-Pfad (für Vorschau unter <user>.github.io/<repo>/), immer mit Schrägstrich am Ende
export const basis = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const pfad = (p = "") => basis + p.replace(/^\//, "");
