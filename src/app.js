import express from 'express';
import fs from 'fs';
import YAML from 'yaml';
import swaggerUi from 'swagger-ui-express';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'ok' });
});

const spec = YAML.parse(fs.readFileSync(new URL('../openapi.yaml', import.meta.url), 'utf8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));

export default app;
