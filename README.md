# FactorAI - Misinformation and Coordination Analysis API

A Spring Boot application that analyzes text for misinformation and network coordination patterns.

## Project Structure

```
factorai/
├── src/main/java/com/factorai/
│   ├── controller/          # REST Controllers
│   ├── service/             # Business Logic
│   ├── repository/          # Data Access Layer
│   ├── model/               # MongoDB Documents
│   ├── dto/                 # Data Transfer Objects
│   └── FactorAiApplication.java
├── src/main/resources/
│   └── application.properties
├── pom.xml
└── README.md
```

## Requirements

- Java 17 or higher
- Maven 3.6 or higher
- MongoDB running on localhost:27017 (or update connection in application.properties)

## Dependencies

- Spring Boot 3.2.0
- Spring Web
- Spring Data MongoDB
- Lombok

## External API Dependencies

The service calls two external APIs:
- **Text Analysis API**: `http://localhost:8001/analyze-text`
- **Network Analysis API**: `http://localhost:8002/analyze-network`

Both APIs should return JSON with the following format:
```json
{
  "misinfoScore": 0.8
}
```

and

```json
{
  "coordinationScore": 0.7
}
```

respectively.

## Build & Run

### Build
```bash
mvn clean package
```

### Run
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### POST /api/analyze
Analyzes provided text for misinformation and coordination patterns.

**Request:**
```json
{
  "text": "Your text to analyze"
}
```

**Response:**
```json
{
  "misinfoScore": 0.8,
  "coordinationScore": 0.7
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:8080/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "Sample text to analyze"}'
```

### GET /api/health
Health check endpoint.

**Response:**
```
FactorAI service is running
```

## Configuration

Edit `src/main/resources/application.properties` to customize:
- Server port (default: 8080)
- MongoDB connection URI
- Logging levels

## Data Storage

All analysis results are stored in MongoDB under the `analyses` collection with the following structure:

```json
{
  "_id": "ObjectId",
  "text": "analyzed text",
  "misinfoScore": 0.8,
  "coordinationScore": 0.7,
  "createdAt": "2026-03-27T12:00:00",
  "updatedAt": "2026-03-27T12:00:00"
}
```

## Error Handling

- If external APIs are unavailable, the service returns default scores of 0.0
- Invalid requests (empty text) return HTTP 400 Bad Request
- All errors are logged for debugging purposes
