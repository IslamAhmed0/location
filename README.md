# 🗺️ Location Service API (NestJS)

## 🚀 Overview

A backend service built with **NestJS**, **PostgreSQL**, and **WebSocket**, to manage and broadcast geo-locations with tag-based categorization.

---

## ✅ Features

- Create locations with latitude, longitude, and tags
- Auto-create tags if they don’t exist
- Fetch all locations with Google Maps links
- Real-time WebSocket broadcast when a new location is added
- In-memory caching for optimized performance
- Swagger API documentation

---

## 📦 Technologies Used

- [NestJS](https://nestjs.com/)
- PostgreSQL + TypeORM
- WebSocket (`@nestjs/websockets`)
- Validation (`class-validator`)
- Environment config (`@nestjs/config`)
- Swagger for API documentation

---



---

## ⚙️ Setup Instructions

### 🐳 Step 1: Start PostgreSQL via Docker

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    container_name: location-db
    restart: always
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: locations_db
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:

docker-compose up -d
git clone <REPO_URL>
cd location-service
npm install
npm run start:dev







