# Apache Hadoop Cluster with Docker 

- Apache Hadoop cluster
- Docker Compose setup
- 1 master and 3 workers
- Python MapReduce demo

<a href="https://www.youtube.com/watch?v=aReuLtY0YMI"><img src="images/maxresdefault.jpg" alt="Watch the video" width="50%"></a>

![alt text](image.png)

## Download zip
```
wget -O hadoop.zip "https://github.com/asimriaz/Advance-DBMS-Fall-2026/blob/Lecture-11/hadoop.zip?raw=1"

unzip hadoop.zip
```

This folder starts a small **Apache Hadoop 3.4.1** cluster on your own computer using Docker,
then runs a **word count written in Python** on it with **Hadoop Streaming**.

```
hadoop/
├── compose.yml        # the cluster: master + worker1..3, plus all Hadoop settings
├── README.md                 # this guide
└── mapreduce/                # mounted inside the master container at /opt/mapreduce
    ├── mapper.py             # MAP:    line of text  ->  (word, 1)
    ├── reducer.py            # REDUCE: (word, [1,1,1]) ->  (word, 3)
    ├── run_wordcount.sh      # puts the input into HDFS, runs the job, prints the result
    └── input/                # sample text files (databases.txt, hadoop.txt, mapreduce.txt)
        ├── databases.txt     # sample text about databases
        ├── hadoop.txt        # sample text about Hadoop
        └── mapreduce.txt     # sample text about MapReduce
```

## 1. Cluster Layout

| Container | Role (master/slave) | Hadoop daemons | Web UI on your computer |
|-----------|--------------------|----------------|-------------------------|
| `master`  | master | HDFS **NameNode**, YARN **ResourceManager**, MapReduce **JobHistory Server** | http://localhost:9870 (HDFS), http://localhost:8088 (YARN), http://localhost:19888 (job history) |
| `worker1` | slave  | HDFS **DataNode**, YARN **NodeManager** | http://localhost:9864 (DataNode), http://localhost:8042 (NodeManager) |
| `worker2` | slave  | HDFS **DataNode**, YARN **NodeManager** | http://localhost:9865, http://localhost:8043 |
| `worker3` | slave  | HDFS **DataNode**, YARN **NodeManager** | http://localhost:9866, http://localhost:8044 |

* **HDFS** (storage): the NameNode on the master keeps the file system metadata; the DataNodes on the
  workers hold the actual blocks. Replication is set to **3**, so every block is stored on all three workers.
* **YARN** (compute): the ResourceManager on the master schedules jobs; each NodeManager offers 2 GB RAM
  and 2 vCPUs to run map and reduce tasks in containers.
* All Hadoop settings (core-site, hdfs-site, yarn-site, mapred-site) are written as environment variables
  at the top of `compose.yml`. The official `apache/hadoop` image turns a variable such as
  `HDFS-SITE.XML_dfs.replication: "3"` into the matching XML property when the container starts.

## 2. Requirements

* Docker Desktop (Windows/macOS) or Docker Engine + Compose plugin (Linux).
* About **4 GB of free RAM** for Docker (Docker Desktop: *Settings → Resources → Memory*).
* Internet access the first time, to download the `apache/hadoop:3.4.1` image (about 1 GB).
* Apple Silicon Macs: if the image will not start, add `platform: linux/amd64` under each service
  and enable "Use Rosetta" in Docker Desktop.

## 3. Start the cluster

Open a terminal **in this `hadoop` folder**:

```bash
docker compose up -d          # downloads the image the first time, then starts 4 containers
docker compose ps             # master, worker1, worker2, worker3 should all be "Up"
```

The first start formats HDFS automatically. Give it about 30 seconds, then check that the master
can see all three slaves:

```bash
docker exec master hdfs dfsadmin -report | grep -E "Live datanodes|^Name:"
#  Live datanodes (3):
#  Name: 172.18.0.3:9866 (worker3...)   ... one line per worker

docker exec master yarn node -list
#  worker1:xxxxx  RUNNING  worker1:8042  0
#  worker2:xxxxx  RUNNING  worker2:8042  0
#  worker3:xxxxx  RUNNING  worker3:8042  0
```

Now open **http://localhost:9870** → *Datanodes* tab (3 live nodes) and
**http://localhost:8088** → *Nodes* (3 running nodes).

## 4. How the Python MapReduce job works

Hadoop Streaming runs any program that reads **standard input** and writes **standard output**.
A key/value pair is one line: `key<TAB>value`.

<img src="images/flowchart.png" width="50%">

<img src="images/image.png" width="50%">

You can test the same logic on your own computer, without Hadoop, with a Unix pipe.
`sort` plays the part of Hadoop's shuffle & sort:

```bash
cat mapreduce/input/*.txt | python3 mapreduce/mapper.py | sort | python3 mapreduce/reducer.py
```

> The scripts run on both Python 3 and Python 2.7. The official Hadoop image only ships Python 2.7
> (`python`), and that is what the worker containers use to run the tasks.

## 5. Run the job step by step

Open a shell inside the master container:

```bash
docker exec -it master bash
```

Everything below is typed **inside** the master container.

**Step 1: Create a folder in HDFS and upload the input**

```bash
hdfs dfs -mkdir -p /user/hadoop/wordcount/input
hdfs dfs -put -f /opt/mapreduce/input/*.txt /user/hadoop/wordcount/input/
hdfs dfs -ls /user/hadoop/wordcount/input
```

See where the blocks were stored (3 copies, one on each worker):

```bash
hdfs fsck /user/hadoop/wordcount/input -files -blocks -locations
```

**Step 2: Run the Python word count with Hadoop Streaming**

```bash
hdfs dfs -rm -r -f /user/hadoop/wordcount/output    # the output folder must not exist yet

hadoop jar /opt/hadoop/share/hadoop/tools/lib/hadoop-streaming-3.4.1.jar \
  -D mapreduce.job.name="python-wordcount" \
  -D mapreduce.job.reduces=2 \
  -files /opt/mapreduce/mapper.py,/opt/mapreduce/reducer.py \
  -mapper   "python mapper.py" \
  -combiner "python reducer.py" \
  -reducer  "python reducer.py" \
  -input  /user/hadoop/wordcount/input \
  -output /user/hadoop/wordcount/output
```

| Option | Meaning |
|--------|---------|
| `-files` | ships the two scripts to every worker that runs a task |
| `-mapper` / `-reducer` | the command each map / reduce task runs |
| `-combiner` | optional "mini reducer" run on the map side (fine here because addition is associative) |
| `-D mapreduce.job.reduces=2` | two reducers, so you get two output files |
| `-input` / `-output` | HDFS paths; the output folder is created by the job |

While it runs (10 to 20 seconds), watch it on **http://localhost:8088**. The console ends with
`Job job_..._0001 completed successfully` and counters such as `Launched map tasks=3`,
`Launched reduce tasks=2`.

**Step 3: View the output**

```bash
hdfs dfs -ls /user/hadoop/wordcount/output
#  _SUCCESS  part-00000  part-00001

hdfs dfs -cat /user/hadoop/wordcount/output/part-00000 | head

# Top 15 words across both reducer outputs
hdfs dfs -cat /user/hadoop/wordcount/output/part-* | sort -t$'\t' -k2,2nr | head -15
```

Expected top of the list with the sample input:

```
the      41
data     18
and      17
a        12
is       12
of       10
```

**Step 4: Copy the result to your computer (optional)**

```bash
hdfs dfs -getmerge /user/hadoop/wordcount/output /opt/mapreduce/wordcount_result.txt
exit
```

Because `/opt/mapreduce` is the `mapreduce/` folder on your computer, the file appears there as
`mapreduce/wordcount_result.txt`.

### Shortcut: everything in one command

```bash
docker exec -it master bash /opt/mapreduce/run_wordcount.sh
```

### Try your own data

Put any `.txt` files in `mapreduce/input/` (they appear in the container straight away) and run the
steps again, or edit `mapper.py`/`reducer.py` and rerun step 2.

## 6. Web UIs

| URL | What to look at |
|-----|-----------------|
| http://localhost:9870 | **NameNode**: *Datanodes* tab (3 live), *Utilities → Browse the file system* to see `/user/hadoop/wordcount` and the blocks of each file |
| http://localhost:8088 | **ResourceManager**: running/finished applications, *Nodes* (3 NodeManagers), memory used per node |
| http://localhost:19888 | **JobHistory**: finished jobs, number of map/reduce tasks, which worker ran each task, counters, task logs |
| http://localhost:9864 / 9865 / 9866 | DataNode on worker1 / worker2 / worker3 |
| http://localhost:8042 / 8043 / 8044 | NodeManager on worker1 / worker2 / worker3 |

Links inside the YARN UI point to names such as `http://worker1:8042`. Your browser cannot resolve
those container names; use the `localhost` ports in the table instead.

## 7. Stop, restart, reset

```bash
docker compose stop          # pause the cluster
docker compose start         # resume it

docker compose down          # remove containers; HDFS data is kept in Docker volumes
docker compose up -d         # bring it back with the same data

docker compose down -v       # remove containers AND all HDFS data (fresh cluster next time)
```

## 8. Troubleshooting

| Problem | Fix |
|---------|-----|
| `Live datanodes (0)` right after start | Wait 30 s; DataNodes register after the NameNode is up. Check `docker logs worker1`. |
| DataNode log says `Incompatible clusterIDs` | The NameNode was re-formatted but old DataNode volumes remain. Run `docker compose down -v` then `up -d`. |
| `Name node is in safe mode` | Wait a few seconds or run `hdfs dfsadmin -safemode wait`. |
| `Output directory ... already exists` | `hdfs dfs -rm -r -f /user/hadoop/wordcount/output` |
| Job stays in ACCEPTED state | Docker has too little RAM. Give Docker at least 4 GB, or check http://localhost:8088 → *Nodes*. |
| `PipeMapRed.waitOutputThreads(): subprocess failed with code 1` | Python error in your script. Test it locally with the pipe in section 4, then look at the task log in http://localhost:19888. |
| A port is already in use | Change the left-hand number in `ports:` in `compose.yml`, e.g. `"19870:9870"`. |
