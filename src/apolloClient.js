import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import awsExports from './aws-exports';

const isLocal = process.env.NODE_ENV === 'development';
const apiEndpoint = isLocal ? 'http://localhost:3001' : awsExports.aws_cloud_logic_custom?.[0]?.endpoint;

if (!apiEndpoint) {
  throw new Error(
    'Missing api endpoint. For local development, start the backend with npm start in amplify/backend/function/expressgraphql/src'
  );
}

const client = new ApolloClient({
  link: createHttpLink({ uri: `${apiEndpoint}/graphql` }),
  cache: new InMemoryCache(),
});

export default client;
