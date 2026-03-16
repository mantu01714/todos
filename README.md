# Nhost Todo App

This repository contains a full-stack Todo application powered by React (frontend) and Nhost (backend).

## Project Structure

The project is structured as a monorepo containing both the frontend and backend code:

- `frontend/` - The React application built with Vite, Tailwind CSS, and shadcn-ui.
- `backend/` - The Nhost backend configuration, including PostgreSQL database migrations and Hasura GraphQL metadata.

*Note: The root directory still contains the original Vite frontend configuration files so that commands run from the root continue to work exactly as before.*

## Getting Started

### 1. Setup the Backend

The backend uses Nhost, which provides a Postgres database, GraphQL API (Hasura), and Authentication.

1. Create a free account at [Nhost](https://nhost.io).
2. Create a new project.
3. Connect your GitHub repository to Nhost, or use the Nhost CLI to push the configuration in the `backend/` folder.
    - The code in `backend/migrations/` will automatically create the `todos` table.
    - The configuration in `backend/metadata/` will set up the correct GraphQL permissions.

### 2. Run the Frontend

The frontend needs to know your Nhost project's subdomain and region.

1. Navigate to the frontend directory:
   ```sh
   cd frontend
   ```
2. Copy the example environment file:
   ```sh
   cp .env.example .env
   ```
3. Edit `.env` and add your Nhost subdomain and region.
4. Install dependencies and start the local development server:
   ```sh
   npm install
   npm run dev
   ```

## Key Technologies

**Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn-ui, Apollo GraphQL (via `@nhost/react-apollo`).
**Backend**: Nhost (PostgreSQL, Hasura Auth, Hasura GraphQL).
