import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const app = express();
const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/img', express.static(path.join(__dirname, '..', 'public/img')));
app.use('/dist', express.static(path.join(__dirname, '..', 'dist')));
app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});
app.get('/en', (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'en', 'index.html'));
});
app.get('/es', (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'es', 'index.html'));
});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map