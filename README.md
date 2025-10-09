Piattaforma Gestione Stock PC
Questa è un'applicazione web full-stack progettata per aziende informatiche, che consente di gestire un inventario di computer e di simulare un processo di approvvigionamento tramite uno shop interno.

L'applicazione è divisa in un backend basato su Express.js che gestisce la logica e il database, e un frontend moderno e reattivo costruito con SvelteKit.

Funzionalità Principali
Autenticazione Utente (JWT): Sistema di registrazione e login sicuro basato su JSON Web Tokens.

Ruoli Utente: Distinzione tra utenti standard e admin, con una chiave segreta per la registrazione di amministratori.

Dashboard Protetta: Un'area centrale accessibile solo dopo il login, che funge da hub di navigazione.

Pannello di Amministrazione:

CRUD completo sui computer (Crea, Leggi, Aggiorna, Elimina).

Interfaccia per aggiungere nuovi modelli, modificare le specifiche e i prezzi, e rimuovere prodotti dal catalogo.

Shop Interattivo:

Visualizzazione dei prodotti disponibili per l'acquisto.

Logica per la selezione di fornitori con sconti e tempi di consegna diversi.

Filtro di priorità per scegliere tra "Miglior Prezzo" e "Consegna Rapida".

Visualizzazione Stock: Una pagina pubblica (ma protetta da login) per visualizzare l'inventario attuale in formato tabellare.

Profilo Utente: Pagina dedicata dove l'utente può visualizzare i propri dati e gestire i metodi di pagamento.

Stack Tecnologico
Backend
Node.js: Ambiente di esecuzione JavaScript.

Express.js: Framework per la creazione di API e del server.

MongoDB: Database NoSQL per la persistenza dei dati.

Mongoose: ODM per modellare e interagire con MongoDB.

JSON Web Token (JWT): Per la gestione delle sessioni e dell'autenticazione.

Bcrypt.js: Per l'hashing sicuro delle password.

dotenv: Per la gestione delle variabili d'ambiente.

Frontend
SvelteKit: Framework full-stack per la creazione di interfacce web performanti.

Svelte: Il compilatore su cui si basa SvelteKit.

Vite: Build tool per lo sviluppo frontend.

Prerequisiti
Prima di iniziare, assicurati di avere installato sul tuo sistema:

Node.js (versione 18.x o superiore)

npm (generalmente installato con Node.js)

Un'istanza di MongoDB in esecuzione (locale o su un servizio cloud come MongoDB Atlas).

Installazione e Avvio
Segui questi passaggi per avviare il progetto in locale.

1. Clona il Repository
git clone <URL_DEL_TUO_REPOSITORY>
cd <NOME_DELLA_CARTELLA>

2. Configurazione del Backend
Naviga nella cartella del backend:

cd backend

Installa le dipendenze:

npm install

Crea un file .env nella root della cartella backend e aggiungi le seguenti variabili, personalizzandole con i tuoi dati:

# Stringa di connessione al tuo database MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@<cluster_url>/<database_name>

# Chiave segreta per firmare i token JWT (usa una stringa lunga e casuale)
JWT_SECRET=LA_TUA_CHIAVE_SEGRETA_SUPER_CASUALE_E_LUNGA

# Chiave per la registrazione di un utente come admin
ADMIN_SECRET_KEY=REGISTRA_ADMIN_SECRET

Avvia il server backend:

node server.js

Il server sarà in ascolto su http://localhost:3000.

3. Configurazione del Frontend
Apri un nuovo terminale e naviga nella cartella del frontend:

cd frontend

Installa le dipendenze:

npm install

Crea un file .env nella root della cartella frontend e aggiungi la stessa chiave segreta JWT del backend:

# QUESTA CHIAVE DEVE ESSERE IDENTICA A QUELLA DEL BACKEND
JWT_SECRET=LA_TUA_CHIAVE_SEGRETA_SUPER_CASUALE_E_LUNGA

Avvia il server di sviluppo del frontend:

npm run dev
