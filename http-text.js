import http from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    const url = new URL( req.url ,`http://${req.headers.host}` );
    const name = url.searchParams.get('name');
    res.end(JSON.stringify({message: `Hello ${name}!`}));
})


server.listen(port, () => console.log(`Server running on port ${port}. Press CTRL+C to stop`));