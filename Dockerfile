# Use OpenJDK 20 base image
FROM openjdk:20-jdk-slim

# Copy the built JAR file to the container
COPY target/ecommerce-0.0.1-SNAPSHOT.jar app.jar

# Expose the port Spring Boot runs on
EXPOSE 8081

# Command to run the app
ENTRYPOINT ["java", "-jar", "/app.jar"]
