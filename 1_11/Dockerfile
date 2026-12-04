# Exercise 1.11: Java Spring example
# The README says the project needs Java 8, so use Amazon Corretto 8 (a free Java 8 JDK image).
FROM amazoncorretto:8

WORKDIR /usr/src/app

# Copy the project (Maven wrapper, pom.xml and sources) into the image.
COPY . .

# Build the jar with the bundled Maven wrapper, as the README instructs.
RUN chmod +x mvnw && ./mvnw package

# The app listens on port 8080.
EXPOSE 8080

# Start the built jar.
CMD ["java", "-jar", "./target/docker-example-1.1.3.jar"]
