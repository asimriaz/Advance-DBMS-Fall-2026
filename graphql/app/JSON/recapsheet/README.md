
## Docker Compose seed data

On the first initialization of the MongoDB data volume, Compose imports
`init/marks.json` and `init/grades.json` into the `recapsheet` database as
the `marks` and `grades` collections. Initialization scripts do not run again
for an existing data volume.

## Load JSON file in to mongodb
```
mongoimport --jsonArray JSON\courses.json -d academic -c courses
```

## Load all JSON files from a folder
```
for %f in (JSON\recapsheet\*.json) do mongoimport --jsonArray %f -d recapsheet -c %~nf
```
## Load all JSON files from a folder (Linux)
```
for f in JSON/recapsheet/*.json; do mongoimport --jsonArray --file "$f" -d recapsheet -c "$(basename "${f%.json}")"; done
```
```
for f in JSON/recapsheet/*.json; do
  docker exec -i mongo-db mongoimport --jsonArray --drop \
    -d recapsheet -c "$(basename "${f%.json}")" < "$f"
done
```
```
for f in JSON/recapsheet/*.json; do
  docker compose exec -T mongo-db mongoimport --jsonArray --drop \
    -d recapsheet -c "$(basename "${f%.json}")" < "$f"
done
```