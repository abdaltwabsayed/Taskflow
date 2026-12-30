# Step 1: build the jar with Maven
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -B -q dependency:go-offline
COPY src src
# The tests need a MongoDB server, so run them on your computer instead
RUN mvn -B -q -DskipTests package

# Step 2: a smaller image with only Java and the jar
FROM eclipse-temurin:25-jre
WORKDIR /app
COPY --from=build /app/target/taskflow-0.0.1-SNAPSHOT.jar app.jar
# Vercel sends requests to port 80. Other hosts can set PORT themselves.
ENV PORT=80
EXPOSE 80
CMD ["java", "-XX:MaxRAMPercentage=70", "-jar", "app.jar"]
