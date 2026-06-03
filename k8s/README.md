# Kubernetes Deployment - COFRAP Frontend

This directory contains Kubernetes manifests for deploying the COFRAP frontend.

## Prerequisites

- Kubernetes cluster (k3s) with Traefik ingress controller
- cert-manager for Let's Encrypt SSL
- Docker image built: `cofrap-frontend:latest`

## Deployment Steps

### 1. Build the Docker image

```bash
cd COFRAP-frontend
docker build -t cofrap-frontend:latest .

# If using a registry:
docker tag cofrap-frontend:latest your-registry/cofrap-frontend:latest
docker push your-registry/cofrap-frontend:latest
```

### 2. Load image into k3s (if using local image)

```bash
# For k3s, you can use:
sudo k3s ctr images import <(docker save cofrap-frontend:latest)

# Or if using a local registry:
# Configure k3s to use the registry in /etc/rancher/k3s/registries.yaml
```

### 3. Apply the manifests

```bash
kubectl apply -f k8s/deployment.yaml
```

### 4. Verify deployment

```bash
kubectl get deployments
kubectl get services
kubectl get ingress
kubectl get pods -l app=cofrap-frontend
```

### 5. Check logs

```bash
kubectl logs -f deployment/cofrap-frontend
```

## Configuration

### API Endpoint

The API endpoint is configured via ConfigMap:

```yaml
data:
  api-url: "http://openfaas-gateway:8080"
```

To change it:

```bash
kubectl set env configmap/cofrap-frontend-config api-url="http://openfaas-gateway:8080"
```

Or edit directly:

```bash
kubectl edit configmap cofrap-frontend-config
```

### DNS / Ingress

The ingress is configured for `cofrap.dev.nimzero.fr`. Update the hostname in `deployment.yaml` if needed.

### SSL Certificate

The deployment uses cert-manager with Let's Encrypt. Make sure:

1. cert-manager is installed:
```bash
kubectl get pods -n cert-manager
```

2. ClusterIssuer exists:
```bash
kubectl get clusterissuer
```

If not, create one:

```yaml
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: your-email@example.com
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: traefik
```

## Scaling

To change the number of replicas:

```bash
kubectl scale deployment cofrap-frontend --replicas=3
```

Or edit the deployment:

```bash
kubectl edit deployment cofrap-frontend
```

## Troubleshooting

### Pod not starting

```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

### Ingress not working

```bash
kubectl describe ingress cofrap-frontend
kubectl get ingress
```

Check Traefik logs:

```bash
kubectl logs -f -n kube-system -l app=traefik
```

### API calls failing

Verify the ConfigMap:

```bash
kubectl get configmap cofrap-frontend-config -o yaml
```

Verify OpenFaaS gateway is reachable:

```bash
kubectl run -it --rm debug --image=alpine --restart=Never -- sh
# Inside the pod:
wget -O- http://openfaas-gateway:8080
```

## Cleanup

```bash
kubectl delete -f k8s/deployment.yaml
```

## Production Checklist

- [ ] Image pushed to Docker registry
- [ ] ConfigMap updated with correct API URL
- [ ] Ingress hostname configured correctly
- [ ] SSL certificate working
- [ ] Pod limits/requests tuned for workload
- [ ] Multiple replicas for HA
- [ ] Monitoring/logging configured
- [ ] CORS headers configured if needed

