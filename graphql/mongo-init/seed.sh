#!/bin/sh
set -eu

mongoimport --host 127.0.0.1 --db recapsheet --collection marks --jsonArray --file /seed/marks.json
mongoimport --host 127.0.0.1 --db recapsheet --collection grades --jsonArray --file /seed/grades.json
