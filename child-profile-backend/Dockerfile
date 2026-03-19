
# Use an official OpenJDK runtime as the base image
FROM openjdk:17-jdk-slim

# Set the working directory inside the container
WORKDIR /app

# Copy Maven files for dependency caching
COPY pom.xml ./
COPY mvnw ./
COPY .mvn .mvn

# Copy the source code
COPY src ./src

# Build the application
RUN ./mvnw clean package -DskipTests

# Expose the port the Spring Boot app runs on
EXPOSE 5003

# Run the JAR file with the correct name
CMD ["java", "-jar", "target/profile-backend-0.0.1-SNAPSHOT.jar"]