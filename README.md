# Webservice Marchfeld – Firmenwebsite

One-Pager für **Webservice Marchfeld – Websites & Wartung** (Dominik Kautz, Marchfeld).
Gestaltung angelehnt an den Stil „Steep“ (refero.design): Ink/Weiß/Grautöne, ein Akzent (Peach + Sienna),
Serif-Überschriften (Source Serif 4), Text in Inter – beide Schriften lokal eingebunden, kein CDN, keine Cookies, kein Tracking.

## Entwickeln

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # statische Seite nach dist/
npm run qa         # nach dem Build: Screenshots, axe (WCAG 2.2 AA), Lighthouse → qa-ergebnis/
```

Inhalte (Firmendaten, Pakete, Abo) stehen zentral in `src/lib/daten.ts`.
Offene bzw. noch zu bestätigende Angaben: siehe [OFFEN.md](OFFEN.md).

## Veröffentlichung über GitHub Pages

Der Workflow `.github/workflows/deploy.yml` baut bei jedem Push. **Veröffentlicht wird erst nach bewusster Freigabe.**

1. Repository muss **Public** sein (GitHub Pages im Gratis-Plan).
2. Settings → Pages → *Build and deployment* → Source: **GitHub Actions** (einmalig).
3. Jeder Push auf `main` baut und veröffentlicht die Seite automatisch (Actions → „Build & Deploy“).
   Unter `https://coding-domix.github.io/webservice-marchfeld-website/` läuft sie mit `noindex`, mit eigener Domain ohne Unterpfad und indexierbar.

## Eigene Domain webservice-marchfeld.at (IONOS)

> Achtung: Die Domain hat aktive E-Mail-Postfächer bei IONOS. **MX-, SPF- (TXT) und DKIM-Einträge nicht anfassen.**
> Nur die Einträge für `@` (A/AAAA) und `www` ändern.

1. **Domain bei GitHub verifizieren** (Schutz vor Übernahme): GitHub → Profil-Settings → Pages → *Add a domain* →
   `webservice-marchfeld.at`. GitHub zeigt einen TXT-Eintrag `_github-pages-challenge-coding-domix` an → bei IONOS anlegen → *Verify*.
2. **IONOS → Domains & SSL → webservice-marchfeld.at → DNS**:
   - Bestehende A/AAAA-Einträge für `@` (IONOS-Standardseite) entfernen bzw. ersetzen.
   - A-Einträge für `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - AAAA-Einträge für `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - CNAME für `www`: `coding-domix.github.io`
3. Repo → Settings → Pages → *Custom domain*: `webservice-marchfeld.at` → Save. Nach erfolgreichem DNS-Check **Enforce HTTPS** aktivieren
   (das Zertifikat kann bis zu 24 h dauern).
4. Workflow erneut starten. Mit eigener Domain baut die Seite automatisch ohne Unterpfad und ohne `noindex`.

DNS-Änderungen brauchen meist Minuten, im Extremfall bis zu 48 h. Prüfen: `nslookup webservice-marchfeld.at`.

Quelle IP-Adressen: [GitHub Docs – Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
