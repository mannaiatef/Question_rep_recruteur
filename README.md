# 🎯 Interview Assistant - Assistant d'Entretien

Une application web moderne qui vous aide à réussir vos entretiens techniques en temps réel. Recevez instantanément des explications, traductions et réponses professionnelles aux questions des recruteurs.

![Interview Assistant](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991?style=for-the-badge&logo=openai)

## ✨ Fonctionnalités

- 🎤 **Reconnaissance vocale** - Utilisez le Web Speech API pour une saisie mains libres
- ⌨️ **Saisie manuelle** - Alternative textuelle pour plus de flexibilité
- 🤖 **Analyse IA** - Propulsé par GPT-4o-mini d'OpenAI
- 📊 **Réponse en 3 parties** :
  - **Explication** - Comprendre ce que le recruteur cherche vraiment
  - **Traduction** - Français ↔ Anglais automatique
  - **Réponse suggérée** - Une réponse naturelle et professionnelle à dire à voix haute
- 🎨 **Interface premium** - Design moderne avec thème sombre et effets glassmorphism
- 🔒 **Sécurisé** - Clé API stockée localement dans votre navigateur

## 🚀 Installation

### Prérequis

- Node.js 18.17.1 ou supérieur
- npm 9.6.7 ou supérieur
- Une clé API OpenAI ([obtenir une clé](https://platform.openai.com/api-keys))

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone https://github.com/mannaiatef/Question_rep_recruteur.git
cd Question_rep_recruteur
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
```
http://localhost:5173
```

## 📖 Utilisation

### Configuration initiale

1. Au premier lancement, entrez votre clé API OpenAI
2. Cliquez sur "Enregistrer" pour sauvegarder (stockage local)

### Pendant un entretien

1. **Option A - Vocal** :
   - Cliquez sur "Écouter" 🎤
   - Parlez ou répétez la question du recruteur
   - La transcription apparaîtra automatiquement

2. **Option B - Texte** :
   - Tapez directement la question dans le champ texte

3. **Obtenir la réponse** :
   - Cliquez sur "Obtenir une réponse"
   - Consultez les 3 sections :
     - 💡 **Explication** - Ce que le recruteur veut savoir
     - 🌐 **Traduction** - Version dans l'autre langue
     - 💬 **Réponse suggérée** - Ce que vous pouvez dire

## 🛠️ Stack Technique

- **Frontend** : React 19 + Vite 5
- **Styling** : TailwindCSS 3.4
- **Icons** : Lucide React
- **AI** : OpenAI SDK (GPT-4o-mini)
- **Speech** : Web Speech API (natif navigateur)

## 📁 Structure du Projet

```
recruteur/
├── src/
│   ├── components/
│   │   ├── InputSection.jsx      # Interface de saisie (vocal + texte)
│   │   └── ResponseCard.jsx      # Carte de réponse réutilisable
│   ├── hooks/
│   │   └── useSpeechRecognition.js  # Hook personnalisé pour la reconnaissance vocale
│   ├── services/
│   │   └── ai.js                 # Client OpenAI avec prompt spécialisé
│   ├── App.jsx                   # Composant principal
│   ├── index.css                 # Styles TailwindCSS
│   └── main.jsx                  # Point d'entrée
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎨 Captures d'écran

### Configuration de la clé API
Interface sécurisée pour configurer votre clé OpenAI.

### Interface principale
Design moderne avec thème sombre, gradients et effets glassmorphism.

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview

# Linter
npm run lint
```

## 🌟 Contexte Technique

L'assistant est optimisé pour les entretiens dans les domaines :
- ☁️ DevOps
- ☕ Java
- ☁️ Cloud (AWS, Azure, GCP)
- 🔧 Microservices
- 🐳 Docker & Kubernetes

## 🔐 Sécurité & Confidentialité

- ✅ Clé API stockée uniquement dans le `localStorage` de votre navigateur
- ✅ Aucune donnée envoyée à des serveurs tiers (sauf OpenAI)
- ✅ Communication directe avec l'API OpenAI depuis le client
- ⚠️ N'utilisez jamais de clés API partagées ou volées

## 📝 License

MIT License - Voir le fichier LICENSE pour plus de détails

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📧 Contact

Atef Mannai - [@mannaiatef](https://github.com/mannaiatef)

Lien du projet : [https://github.com/mannaiatef/Question_rep_recruteur](https://github.com/mannaiatef/Question_rep_recruteur)

## 🙏 Remerciements

- [OpenAI](https://openai.com) pour l'API GPT
- [Lucide](https://lucide.dev) pour les icônes
- [TailwindCSS](https://tailwindcss.com) pour le framework CSS
- [Vite](https://vitejs.dev) pour l'outil de build ultra-rapide

---

⭐ Si ce projet vous aide, n'hésitez pas à lui donner une étoile !
