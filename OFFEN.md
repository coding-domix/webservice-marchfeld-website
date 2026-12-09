# Offene Angaben vor dem Livegang

Stand 09.12.2026, nach Abgleich mit den Unterlagen in „Gewerbe & Behörden“.

## Erledigt / bestätigt
- Gewerbewortlaut: „Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik“ (freies Gewerbe), GISA-Zahl 40445014, BH Gänserndorf – stimmt mit dem GISA-Auszug vom 04.12.2026 überein.
- Firmenbuch: nicht eingetragen (Feld in der Gewerbeanmeldung leer gelassen) – Impressum sagt das so.
- UID: keine (Kleinunternehmer) – Impressum nennt keine. Sobald eine UID vergeben wird, im Impressum ergänzen.
- Porträt: Dominik hat die vollen Rechte, Bildnachweis „Porträtfoto: Dominik Kautz“.
- WhatsApp: 0660 7686655 ist über WhatsApp erreichbar.
- Anschrift: steht nur im Impressum (gesetzlich vorgeschrieben, § 5 ECG / § 63 GewO). Überall sonst „Aus dem Marchfeld“.

## Live-Schaltung
- 09.12.2026: DNS bei IONOS gesetzt (A/AAAA für @, CNAME für www), Custom Domain in GitHub Pages eingetragen. Mail-Records unverändert.
- Zu prüfen: HTTPS erzwingen (Settings → Pages), danach Seite auf https://webservice-marchfeld.at ansehen.

## Noch offen
1. **WKO-Fachgruppe**: In den Unterlagen steht sie nicht (WKO-Post fehlt noch). Das Impressum nennt nur „Mitglied der Wirtschaftskammer Niederösterreich“. Eine Fachgruppe ist für § 5 ECG nicht nötig; wer sie ergänzen will, trägt sie nach Erhalt der WKO-Post ein.
2. **Hero-Headline**: vorläufig, wird später überarbeitet.
3. **Lighthouse-Karte im Hero**: zeigt 100 (gemessen 09.12.2026, mobil, Schwankung 99–100). Nach größeren Änderungen `npm run qa` und Wert in `src/pages/index.astro` (`lighthouse`) anpassen.
4. **Hosting-Angabe im Vertrag** (§ 7: Cloudflare Pages oder Netlify): Die eigene Seite läuft auf GitHub Pages. Für Kundenseiten ggf. Vertrag anpassen.
