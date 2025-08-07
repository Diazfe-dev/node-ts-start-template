import express from 'express';
import type { Application } from 'express';

class Server {
    private static instance: Server;
    private app: Application;

    private constructor() {
        this.app = express();
    }

    public static getInstance(): Server {
        if (!Server.instance) {
            Server.instance = new Server();
        }
        return Server.instance;
    }

    public getApp(): Application {
        return this.app;
    }

    public setMiddleware(middleware: express.RequestHandler): Application {
        this.app.use(middleware);
        return this.app
    }
}

export default Server;