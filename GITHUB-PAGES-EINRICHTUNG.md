# Best Hair — GitHub verknüpfen & GitHub Pages

## Schnellweg (ein Befehl)

Im Projektordner liegt **`push-github.sh`**. Dieses Script:

1. nutzt **`gh`** (GitHub CLI) — liegt bei dir bereits unter **`~/.local/bin/gh`**, wenn du dort installiert hast (Pfad liegt u. a. in diesem Script unter `PATH`)
2. fordert beim ersten Mal **`gh auth login`** an (Browser / Verknüpfung mit GitHub)
3. erstellt ein **öffentliches Repo** unter deinem Account (Standardname **`best-hair-bornheim`**)
4. setzt **`origin`** und pusht **`main`**

```bash
cd "/Users/fvffh4dvq05g/Desktop/Bergerstrasse/Best Hair - Bergerstraße 165 Frankfurt"
./push-github.sh
```

**Anderer Repo-Name** (falls der Standard schon vergeben ist):

```bash
GITHUB_REPO_NAME=mein-best-hair-landing ./push-github.sh
```

Falls `command not found: gh`: [GitHub CLI installieren](https://cli.github.com/) oder `$HOME/.local/bin` in den PATH aufnehmen (das Script nimmt diese Zeile bereits mit).

---

## GitHub Pages einschalten

Im Repo auf github.com:

1. **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch **`main`**, Folder **`/ (root)`**

Die URL wird dann etwa so: **`https://<dein-login>.github.io/<repo-slug>/`**

---

## Manueller Weg ohne `gh`

- Repo auf [github.com/new](https://github.com/new) anlegen (öffentlich), **ohne** README dort.
- Dann:

```bash
git remote add origin https://github.com/DEIN-USERNAME/DEIN-REPO.git
git push -u origin main
```

---

## Passwort im Frontend (`BestHair26`)

Liegt **sichtbar** im gelieferten JavaScript — keine echte Serversicherheit, nur eine **simple Entwurfssperre**. Für echten Schutz: Basic Auth beim Hoster oder privates Repo ohne öffentliche Pages.
