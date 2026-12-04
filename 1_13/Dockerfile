# Exercise 1.13: Go backend
# The README asks for Go 1.16, so use the official golang:1.16 image.
FROM golang:1.16

WORKDIR /usr/src/app

# Copy the project files.
COPY . .

# Build the binary (named "server") as the README instructs.
RUN go build

# The server listens on port 8080 by default (PORT env variable).
ENV PORT=8080
EXPOSE 8080

# Start the server.
CMD ["./server"]
