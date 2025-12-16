# MySASSFramework

Framework **SASS modulaire** servant de base à un **générateur de sites statiques**, reposant sur :
- des **composants HTML injectés dynamiquement**
- un **design system basé sur CSS Custom Properties**
- un **système de thèmes dynamiques** (sans recompilation, sans rechargement)
- **zéro dépendance externe**

Le projet a une vocation **pédagogique**, mais repose sur des **patterns professionnels** proches d’un mini-framework front-end.

---

## 🎯 Objectifs du projet

- Séparer clairement :
  - la **structure HTML**
  - le **style (SASS / design system)**
  - la **logique JavaScript**
- Permettre :
  - l’ajout simple de composants
  - l’ajout de pages
  - le changement global de thème en temps réel
- Servir de base à :
  - un générateur de sites statiques
  - un design system
  - un framework CSS/JS léger

---

## 📁 Architecture du projet

```
.
├── components/
├── css/
├── js/
├── sass/
├── index.html
└── README.md
```

---

## 🧩 Principe de fonctionnement

Les pages assemblent uniquement des composants HTML injectés dynamiquement via l’attribut `data-sas-component`.
Aucun style inline, aucune logique métier dans le HTML.

---

## 🎨 Design system & thèmes

- Toutes les couleurs, espacements et tailles sont définis via **CSS Custom Properties**
- Les thèmes sont appliqués via des classes sur `<html>`
- Le changement de thème est instantané et persisté via `localStorage`

---

## ⚙️ JavaScript

Le fichier `js/app.js` :
- charge dynamiquement les composants
- gère les thèmes
- utilise l’event delegation pour les interactions

---

## 🛠️ Compilation SASS

```bash
sass sass/app.scss css/app.css
```

Mode watch :

```bash
sass --watch sass/app.scss:css/app.css
```

---

## 🚀 Lancer le projet

```bash
python3 -m http.server
```

Puis ouvrir http://localhost:8000

---

## 📌 Conclusion

MySASSFramework est une base saine, modulaire et extensible pour construire un générateur de sites ou un design system moderne sans dépendance.
