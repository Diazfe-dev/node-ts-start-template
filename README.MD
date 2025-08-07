## Node backend with Express and TypeScript starter project.

### For local development:

#### Requeried tools:
- Node js needed.
- Docker compose needed.

#### Run locally:

- Clone the repository
- Run `npm install` to install dependencies
- Copy the .env.example file to .env and set the environment variables.
- Make sure you have docker and docker compose installed.
- Run docker compose up --build -d to start the database server.
- Run `npm run start:dev` to start the development server.
- The server will be running at `http://localhost:port` (default port is 3000).

#### Hints:
This project uses typescript and runs with mysql database.
You can change the database settings in the docker-compose.yml file.
Make sure to set the database settings in the .env file.