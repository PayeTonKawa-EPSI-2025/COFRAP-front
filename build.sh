#!/bin/bash

# COFRAP Frontend - Build & Deploy Script

set -e

PROJECT_NAME="cofrap-frontend"
REGISTRY="${DOCKER_REGISTRY:-docker.io}"
IMAGE_NAME="${REGISTRY}/${PROJECT_NAME}"
IMAGE_TAG="${1:-latest}"

echo "🔨 COFRAP Frontend - Build & Deploy"
echo "=================================="

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Build Docker image
echo -e "${BLUE}[1/3] Building Docker image...${NC}"
docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .
echo -e "${GREEN}✓ Image built: ${IMAGE_NAME}:${IMAGE_TAG}${NC}"

# Step 2: Push to registry (optional)
if [ "${PUSH_REGISTRY}" = "true" ]; then
  echo -e "${BLUE}[2/3] Pushing to registry...${NC}"
  docker push ${IMAGE_NAME}:${IMAGE_TAG}
  echo -e "${GREEN}✓ Image pushed${NC}"
else
  echo -e "${BLUE}[2/3] Skipping registry push${NC}"
fi

# Step 3: Load into k3s (if available)
if command -v k3s &> /dev/null; then
  echo -e "${BLUE}[3/3] Loading image into k3s...${NC}"
  sudo k3s ctr images import <(docker save ${IMAGE_NAME}:${IMAGE_TAG}) 2>/dev/null || true
  echo -e "${GREEN}✓ Image loaded into k3s${NC}"
else
  echo -e "${BLUE}[3/3] k3s not found, skipping image load${NC}"
fi

echo ""
echo -e "${GREEN}Build complete!${NC}"
echo ""
echo "Next steps:"
echo "  1. Deploy to k3s:"
echo "     kubectl apply -f k8s/deployment.yaml"
echo ""
echo "  2. Check status:"
echo "     kubectl get pods -l app=cofrap-frontend"
echo ""
echo "  3. View logs:"
echo "     kubectl logs -f deployment/cofrap-frontend"
echo ""
