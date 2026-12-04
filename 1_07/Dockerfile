# Exercise 1.7: image "curler"
# Start from the Ubuntu 24.04 base image, as the exercise asks.
FROM ubuntu:24.04

# Install curl (needed by script.sh). Clean the apt lists to keep the image smaller.
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Copy the script into the image and make it executable.
WORKDIR /usr/src/app
COPY script.sh .
RUN chmod +x script.sh

# Run the script when the container starts.
CMD ["./script.sh"]
