# Health Connect Platform

Plataforma de contratacao de profissionais de saude.

## Backend

Spring Boot 3.4 + JPA + H2

```bash
cd backend
mvn spring-boot:run
```

API roda em `http://localhost:8080`

## Frontend

React 18 + Vite

```bash
cd frontend
npm install
npm run dev
```

Frontend roda em `http://localhost:5173`

## Funcionalidades

- Cadastro e login de usuarios (pacientes e profissionais)
- Busca de profissionais por especialidade
- Agendamento de consultas
- Cancelamento de consultas
- Painel de consultas do paciente
