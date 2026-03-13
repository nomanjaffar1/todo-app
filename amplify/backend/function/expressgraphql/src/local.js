process.env.REGION = 'us-east-1';
process.env.STORAGE_TODOTABLE_NAME = 'todos-dev';

import { app, startServer } from './app.js';

startServer().then(() => {
  app.listen(3001, () => {
    console.log('GraphQL server running on http://localhost:3001/graphql');
  });
});