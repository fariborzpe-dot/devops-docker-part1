# Exercise 1.12: React frontend (the exercise requires an Ubuntu base image)
FROM ubuntu:24.04

# The project uses react-scripts 4, which does not work with the newest Node versions,
# so Node.js 16 (the version the README mentions) is used.
# Node.js 16 is installed from the official nodejs.org binary archive. (The NodeSource
# setup script from the README no longer works on Ubuntu 24.04: apt picks Ubuntu's own
# Node 18 package, which has no npm.) The archive matching the CPU is chosen, so this
# also works on Apple Silicon Macs (arm64).
ARG NODE_VERSION=16.20.2
RUN apt-get update && apt-get install -y curl ca-certificates xz-utils \
    && ARCH=$(dpkg --print-architecture | sed 's/amd64/x64/') \
    && curl -fsSL https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-${ARCH}.tar.xz \
       | tar -xJ -C /usr/local --strip-components=1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

# Copy the project files.
COPY . .

# Install dependencies, build the static production files into ./build,
# and install "serve" to serve them.
RUN npm install && npm run build && npm install -g serve

# serve listens on port 5001.
EXPOSE 5001

# Serve the built static files on port 5001.
CMD ["serve", "-s", "-l", "5001", "build"]
