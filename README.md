## Install Docker Cache Server
```bash
echo '{
    "dns": [ "8.8.8.8", "1.1.1.1" ],
    "insecure-registries": [ "10.0.149.224:5001" ],
    "registry-mirrors": [ "http://10.0.149.224:5001" ]
}' | sudo tee /etc/docker/daemon.json && sudo systemctl restart docker
```
## Check Docker Cache Server
```bash
docker info | grep -A1 "Registry Mirrors"
```


```
CREATE USER g2412367 WITH PASSWORD 'abc.123';
CREATE DATABASE g2412367 WITH OWNER g2412367;
```
