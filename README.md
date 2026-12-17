# EGM Office – Thème SERA

Une pièce aux couleurs de **SERA – Gérard Perrier Industrie** pour
[EGM Office](https://github.com/bastlam/egm-vscode-copilot), l'extension VS Code qui anime
les revues EGM : le hall de l'entreprise, d'après le fond d'écran Teams.

- **Décor** : panneau en chêne avec le logo SERA (rétroéclairé la nuit), « GERARD PERRIER
  INDUSTRIE » et ALTESOFT ; mur bleu pâle et photos encadrées (armoire électrique, objets
  connectés, salle de supervision) ; longue étagère flottante, appliques, béton gris au soleil ;
  bureaux en chêne clair dont l'écran affiche un synoptique pendant le travail ; fauteuils gris,
  pots en terrazzo, aquarium moderne, portes vitrées à bande bleue.
- **Personnages** : l'éléphant en chef de projet (veste marine, lunettes, badge), les goldfish
  en techniciens (casquette SERA, badge), Willy en petite armoire électrique sur pattes.
- **Rapports** : des classeurs bleus, gris une fois lus.

## Installer

Il faut **EGM Office 0.43.0 ou plus récent**, qui lit les thèmes des autres extensions.

1. Téléchargez `egm-office-theme-sera-<version>.vsix` depuis la
   [dernière release](https://github.com/bastlam/egm-office-theme_sera/releases/latest).
2. Installez-le : `code --install-extension egm-office-theme-sera-<version>.vsix`
   (ou **Extensions : Installer à partir de VSIX…** dans la palette).
3. Palette : **EGM Office : Changer le thème du bureau**, puis **SERA** sous « Thèmes des
   extensions ».

L'installation ne change rien d'elle-même : le thème est proposé, jamais imposé. « Aléatoire »
peut aussi le tirer. Le choix est enregistré dans les réglages `egmOffice.theme`
(« Thème d'une extension ») et `egmOffice.extensionTheme`
(`bastlam.egm-office-theme-sera/sera`).

## Développer

- Le thème : [`themes/sera.js`](themes/sera.js), écrit selon le guide d'EGM Office
  [`COMPANY-THEMES.md`](https://github.com/bastlam/egm-vscode-copilot/blob/main/office/media/themes/COMPANY-THEMES.md)
  (contrat `themesApi: 1`).
- Tests : `npm test` (Node 22+). Ils chargent `sprites.js` et `themes/kit.js` d'EGM Office
  depuis un dossier voisin `../egm-vscode-copilot`, ou depuis `EGM_OFFICE_MEDIA`.
- VSIX : `python tools/build_vsix.py` → `dist/egm-office-theme-sera-<version>.vsix`.
- Release : montez `version` dans `package.json`, complétez le CHANGELOG, puis poussez un tag
  `vX.Y.Z`. Le workflow [Release](.github/workflows/release.yml) teste, construit le VSIX, le
  publie dans la release et atteste sa provenance.
