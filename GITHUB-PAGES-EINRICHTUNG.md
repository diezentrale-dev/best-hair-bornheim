# Best Hair Website auf GitHub Pages veröffentlichen

Auf diesem Rechner war die **GitHub CLI (`gh`) nicht installiert** – daher musst du die Verbindung zu GitHub einmalig selbst einrichten (Anmeldung / Token).

## 1. Zugriff auf GitHub gewähren (Rechte einholen)

- **Empfohlen:** [GitHub CLI installieren](https://cli.github.com/), dann im Terminal:
  ```bash
  gh auth login
  ```
  Anweisungen befolgen (Browser oder Token).
- **Alternativ:** [GitHub Desktop](https://desktop.github.com/) verwenden oder ein **Personal Access Token** für HTTPS-Push erstellen unter  
  GitHub → **Settings** → **Developer settings** → **Personal access tokens**.

## 2. Neues Repository anlegen

- Auf [github.com/new](https://github.com/new) ein **öffentliches** Repository erstellen  
  (z. B. Name `best-hair-frankfurt`), **ohne** README/Gitignore dort anlegen – der Ordner liegt schon vor.

Im Projektordner (dieser enthält `index.html`):

```bash
cd "/Users/fvffh4dvq05g/Desktop/Bergerstrasse/Best Hair - Bergerstraße 165 Frankfurt"
git init -b main
git add .
git commit -m "Best Hair Landing: Inhalt und clientseitiges Zugangs-Passwort"
git remote add origin https://github.com/DEIN-USERNAME/best-hair-frankfurt.git
git push -u origin main
```

(`DEIN-USERNAME` und Repo-URL anpassen.)

## 3. GitHub Pages aktivieren

Im Repository bei GitHub:

1. **Settings** → **Pages**
2. **Build and deployment**: Source **Deploy from a branch**
3. Branch **`main`**, Folder **`/ (root)`** → Save

Nach kurzer Zeit ist die Seite unter `https://DEIN-USERNAME.github.io/best-hair-frankfurt/` erreichbar (genaue URL steht dann bei Pages).

## Passwort-Schutz (`BestHair26`)

Das Passwort steht **im ausgelieferten JavaScript**. Jeder kann „Seitenquelltext anzeigen“ und sieht es dort – das ist keine echte Serversicherheit, nur eine **leichte Schwelle** für einen Entwurf.

Für echten Schutz: z. B. **Privates Repo** ohne Pages, oder Hosting mit **Basic Auth** (Cloudflare/Vercel/Netlify), oder Zugriff nur per VPN.

