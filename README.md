# Apache Spark Lab (Docker Compose)

<a href="https://www.youtube.com/watch?v=QaoJNXW6SQo"><img src="images/spark.jpg" alt="Watch the video" width="50%"></a>


One Spark 3.5.3 standalone cluster with a working example for each Spark module:

| Module (Hadoop counterpart) | Spark component | Example |
|---|---|---|
| Batch Processing (MapReduce) | Spark Core / DataFrames | `apps/01_batch_processing.py` |
| Structured Data Analysis | Spark SQL | `apps/02_spark_sql_structured.py` |
| Machine Learning (Mahout) | MLlib: clustering, classification, recommendation | `apps/03_mllib_analysis.py` |
| Interactive SQL (Impala) | Spark Thrift Server + beeline / JDBC | `sql/04_interactive.sql` |
| Real-time Streaming (Storm) | Structured Streaming | `apps/05_streaming.py` |

## Start
```bash
cd~
mkdir apache_spark
wget -O spark-lab.zip "https://github.com/asimriaz/Advance-DBMS-Fall-2026/blob/Lecture-12/spark-lab.zip?raw=1"
unzip spark-lab.zip
```

```bash
docker compose up -d --build        # first build pulls apache/spark and installs numpy
docker compose ps
```

| UI | URL |
|---|---|
| Spark Master | http://localhost:8080 |
| Workers | http://localhost:8081, http://localhost:8082 |
| Running job UI | http://localhost:4040 |
| Thrift Server UI (SQL tab) | http://localhost:4050 |
| History Server (finished jobs) | http://localhost:18080 |

## Run the examples
```bash
# 1. Batch processing
docker compose exec spark-master spark-submit /opt/spark/apps/01_batch_processing.py

# 2. Spark SQL
docker compose exec spark-master spark-submit /opt/spark/apps/02_spark_sql_structured.py

# 3. MLlib
docker compose exec spark-master spark-submit /opt/spark/apps/03_mllib_analysis.py

# 4. Interactive SQL (run the script, or open an interactive beeline prompt)
docker compose exec spark-thrift beeline -u jdbc:hive2://localhost:10000 -f /opt/spark/sql/04_interactive.sql
docker compose exec spark-thrift beeline -u jdbc:hive2://localhost:10000
#    Or interactive shells: spark-sql / pyspark / spark-shell
docker compose exec spark-master spark-sql
docker compose exec spark-master pyspark

# 5. Streaming (the stream-producer container writes new events every 5 s; Ctrl+C to stop)
docker compose logs -f stream-producer       # watch the source
docker compose exec spark-master spark-submit /opt/spark/apps/05_streaming.py
```

## Spark's own built-in examples (shipped in the image)
```bash
docker compose exec spark-master run-example SparkPi 100
docker compose exec -w /opt/spark spark-master spark-submit examples/src/main/python/wordcount.py /opt/spark/data-lab/sample.txt
docker compose exec -w /opt/spark spark-master spark-submit examples/src/main/python/ml/kmeans_example.py
docker compose exec -w /opt/spark spark-master spark-submit examples/src/main/python/ml/als_example.py
docker compose exec spark-master ls /opt/spark/examples/src/main/python /opt/spark/examples/src/main/python/ml
```

## Outputs
Results go to the `spark-output` volume (`/opt/spark/output` in the containers):
```bash
docker compose exec spark-master ls -R /opt/spark/output | head -40
```

## Resources
2 workers x 3 cores x 3 GB. Each app is capped at 2 cores (`conf/spark-defaults.conf`) and the Thrift server at 1,
so the Thrift server, a streaming job and a batch job can run at the same time. On a laptop with 8 GB RAM,
lower `SPARK_WORKER_MEMORY` to `2g` in `docker-compose.yml`.

## Stop / reset
```bash
docker compose down        # stop (keeps volumes: tables, outputs, event logs)
docker compose down -v     # stop and delete all data
```
