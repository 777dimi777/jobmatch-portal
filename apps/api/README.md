# JobMatch API

Express backend za JobMatch platformu.

## Pokretanje

Iz root foldera repozitorijuma:

```powershell
npm run dev:api
```

Zdravstveni endpoint:

```text
GET http://localhost:4000/api/health
```

Sledeći slojevi biće `routes`, `controllers`, `services` i `database`, kako bismo API održali odvojenim od Neo4j i Cassandra implementacije.
