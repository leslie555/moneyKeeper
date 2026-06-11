import app from './app';
import { config } from './config';

app.listen(config.port, () => {
  console.log(`[MoneyKeeper API] running at http://localhost:${config.port}`);
  console.log(`[Swagger Docs] available at http://localhost:${config.port}/api-docs`);
});
