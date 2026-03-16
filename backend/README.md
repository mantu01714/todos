# Nhost Todo App - Backend

This is the Nhost backend for the Todo App, including database migrations and metadata for the GraphQL API.

## Database

The database contains a `todos` table with the following structure:
- `id` (UUID, primary key)
- `title` (text)
- `is_completed` (boolean)
- `created_at` (timestamp, defaults to now)
- `user_id` (UUID, foreign key to `auth.users`)

## Setup

If you have the Nhost CLI installed, you can start the local environment:

```sh
nhost up
```

Alternatively, push this code to a GitHub repository connected to your Nhost cloud project, and Nhost will automatically apply the database migration and Hasura metadata.
