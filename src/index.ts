import coolors from 'coolors';
import config from './config/env-vars.ts';
import logger from './config/logger.ts';
const { PORT, NODE_ENV } = config;

import Server from './server/server.ts';

const app = Server
    .getInstance()
    .getApp()
    .use(logger);

app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.listen(PORT, () => {
    if(NODE_ENV === 'development') {
        console.clear()
        console.log(coolors(`${NODE_ENV.toUpperCase()} MODE`, {
            text: 'yellow',
            background: 'black',
            bold: true,
        }));
    }
    console.log(coolors(`Server running at: http://localhost:${PORT}`,{
        text: 'blue',
        background: 'black',
        bold: true,
        underline: true,
    }));
});