# JobMatch API

Express i TypeScript backend za JobMatch portal.

## Priprema

Komande se pokreću iz root foldera `jobmatch-portal`.

Instaliraj zavisnosti:

```powershell
npm install
```

Ako u root folderu još nemaš `.env`, napravi ga kopiranjem primera:

```powershell
Copy-Item .env.example .env
```

U `.env` postavi svoju lokalnu `NEO4J_PASSWORD` vrednost. Nemoj slati `.env` na Git.

## Pokretanje Neo4j baze

Pokreni Docker Desktop, a zatim:

```powershell
docker compose up -d neo4j
docker compose ps
```

Otvori Neo4j Browser na `http://localhost:7474` i prijavi se korisnikom `neo4j` i lozinkom iz `.env` fajla.

Na novoj bazi pokreni sadržaj sledećih fajlova u Neo4j Browseru, ovim redom:

1. `infrastructure/neo4j/schema.cypher`
2. `infrastructure/neo4j/seed.cypher`

Seed sadrži demo podatke, uključujući kandidata Marka i oglas kompanije TechNova.

Ako Neo4j već ima sačuvane podatke, promena `NEO4J_PASSWORD` u `.env` fajlu sama po sebi ne menja postojeću lozinku u bazi.

## Pokretanje API-ja

Iz root foldera:

```powershell
$env:DOTENV_CONFIG_PATH = (Resolve-Path .\.env).Path
npm run dev:api
```

API je podrazumevano dostupan na `http://localhost:4000`.

## Dostupne rute

- `GET /api/health` — provera Express API-ja.
- `GET /api/health/neo4j` — provera veze sa Neo4j bazom.
- `GET /api/recommendations/:candidateId` — preporuke poslova.
- `GET /api/candidates/:candidateId/skills` — kandidatove veštine.
- `GET /api/candidates/:candidateId/applications` — kandidatove prijave.
- `POST /api/candidates/:candidateId/applications` — prijava na oglas.
- `GET /api/jobs/search?q=Frontend&page=1` — pretraga oglasa.

Primer tela za slanje prijave:

```json
{
  "jobId": "job-frontend-react",
  "note": "Zainteresovan sam za posao."
}
```

Rute sa ID-jem kandidata su za lokalni razvoj. Pre upotrebe sa stvarnim korisnicima potrebni su autentifikacija i provera pristupa profilu.

## Testiranje

Pokreni Neo4j i API, a zatim u drugom terminalu iz root foldera:

```powershell
node --test apps/api/test/smoke.test.mjs
npm run build:api
```

Smoke testovi proveravaju osnovnu dostupnost API-ja i Neo4j-a i nekoliko očekivanih HTTP odgovora. Ne pokrivaju sve poslovne slučajeve.