# 💻 Piattaforma Gestione Stock PC

**Piattaforma Gestione Stock PC** è un'applicazione web full-stack progettata per aziende informatiche, che consente di gestire un inventario di computer e di simulare un processo di approvvigionamento tramite uno shop interno.

L'applicazione è composta da:
- Un **backend** basato su **Express.js** che gestisce la logica e il database.
- Un **frontend** moderno e reattivo costruito con **SvelteKit**.

---

## 🚀 Funzionalità Principali

### 🔐 Autenticazione Utente (JWT)
- Sistema di **registrazione e login sicuro** basato su **JSON Web Tokens**.

### 👥 Ruoli Utente
- Distinzione tra **utenti standard** e **amministratori**, con una **chiave segreta** dedicata per la registrazione degli admin.

### 📊 Dashboard Protetta
- Un'area centrale accessibile solo dopo il login, che funge da hub di navigazione.

### 🛠️ Pannello di Amministrazione
- CRUD completo sui computer (Crea, Leggi, Aggiorna, Elimina).  
- Interfaccia per aggiungere nuovi modelli, modificare specifiche e prezzi, e rimuovere prodotti dal catalogo.

### 🛒 Shop Interattivo
- Visualizzazione dei prodotti disponibili per l’acquisto.  
- Logica per la selezione di **fornitori** con sconti e tempi di consegna diversi.  
- Filtro di priorità per scegliere tra **“Miglior Prezzo”** e **“Consegna Rapida”**.

### 📦 Visualizzazione Stock
- Pagina (protetta da login) che mostra l’inventario attuale in formato tabellare.

### 🙍‍♂️ Profilo Utente
- Pagina dedicata alla gestione dei dati personali e dei metodi di pagamento.

---

## 🧱 Stack Tecnologico

### **Backend**
- [Node.js](https://nodejs.org/) – Ambiente di esecuzione JavaScript.  
- [Express.js](https://expressjs.com/) – Framework per la creazione del server e delle API.  
- [MongoDB](https://www.mongodb.com/) – Database NoSQL per la persistenza dei dati.  
- [Mongoose](https://mongoosejs.com/) – ODM per modellare e interagire con MongoDB.  
- [JSON Web Token (JWT)](https://jwt.io/) – Gestione sicura delle sessioni e autenticazione.  
- [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js) – Hashing sicuro delle password.  
- [dotenv](https://github.com/motdotla/dotenv) – Gestione delle variabili d’ambiente.

### **Frontend**
- [SvelteKit](https://kit.svelte.dev/) – Framework full-stack moderno e performante.  
- [Svelte](https://svelte.dev/) – Compilatore reattivo e leggero.  
- [Vite](https://vitejs.dev/) – Build tool veloce per lo sviluppo frontend.

---

## 🧩 Prerequisiti

Assicurati di avere installato:

- **Node.js** (versione 18.x o superiore)  
- **npm** (installato insieme a Node.js)  
- **MongoDB** (in locale o su cloud, es. [MongoDB Atlas](https://www.mongodb.com/atlas))

---

## ⚙️ Installazione e Avvio

### 1️⃣ Clona il Repository

```bash
git clone <URL_DEL_TUO_REPOSITORY>
cd <NOME_DELLA_CARTELLA>
```
---

### 2️⃣ Configurazione del Backend

Entra nella cartella del backend:
```bash
cd backend
```

Installa le dipendenze:

```bash
npm install
```

Crea un file .env nella root della cartella backend con le seguenti variabili (personalizzale con i tuoi dati):

```.env
# Stringa di connessione al tuo database MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@<cluster_url>/<database_name>

# Chiave segreta per firmare i token JWT (usa una stringa lunga e casuale)
JWT_SECRET=LA_TUA_CHIAVE_SEGRETA_SUPER_CASUALE_E_LUNGA

# Chiave per la registrazione di un utente come admin
ADMIN_SECRET_KEY=REGISTRA_ADMIN_SECRET
```

Avvia il server backend:

```bash
node server.js
```

Il server sarà attivo su:
👉 http://localhost:3000

### 3️⃣ Configurazione del Frontend

Apri un nuovo terminale e naviga nella cartella del frontend:

```bash
cd frontend
```

Installa le dipendenze:

```bash
npm install
```


Crea un file .env nella root della cartella frontend e aggiungi la stessa chiave JWT del backend:

```.env
# QUESTA CHIAVE DEVE ESSERE IDENTICA A QUELLA DEL BACKEND
JWT_SECRET=LA_TUA_CHIAVE_SEGRETA_SUPER_CASUALE_E_LUNGA
```

Avvia il server di sviluppo del frontend:

```bash
npm run dev
```

L’applicazione sarà disponibile su:
👉 http://localhost:5173
