# hello-homework

A very small Node.js web server. It answers every request with "Hello from my homework container".
Made for the DevOps with Docker course (University of Helsinki), exercise 1.15.

## How to run

    docker run -d -p 3000:3000 USERNAME/hello-homework

Then open http://localhost:3000 in the browser.

To use another port inside the container:

    docker run -d -p 8080:8080 -e PORT=8080 USERNAME/hello-homework
