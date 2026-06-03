#!/bin/sh

# Generate runtime config from environment variables
cat > /app/dist/config.js << EOF
window.__APP_CONFIG__ = {
  API_URL: '${VITE_API_URL}'
};
EOF

# Start the server
exec serve -s dist -l 3000
