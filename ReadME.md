# Солянка

Кулинарный сервис для публикации и просмотра рецептов. Главная страница знакомит пользователя с проектом, даёт доступ к разделам рецептов и профилю.

## Стек технологий

- **Backend:** Java 17, Spring Boot
- **Frontend:** React, TypeScript, Vite
- **Аутентификация:** Keycloak (realm `solyanka`)
- **Инфраструктура:** Docker

---

## Быстрый запуск

### 1. Установить зависимости
```bash
cp .env.example .env
```

### 2*. Прописать в файле hosts (C:\Windows\System32\drivers\etc\hosts)
```
127.0.0.1 keycloak
```

### 3. Запустить Docker
```bash
docker compose up --build -d
```

## Эндпоинты
| Сервис                           | Адрес                                      |
|:---------------------------------|:-------------------------------------------|
| Приложение (Frontend)            | http://localhost:3000                      |
| Документация API (Swagger)       | http://localhost:8080/swaggerUI/index.html |
| Проверка статуса (Health)        | http://localhost:8080/actuator/health      |
| Сервис аутентификации (Keycloak) | http://keycloak:9090                       |
| Объектное хранилище (Minio)      | http://localhost:9000                      |
---