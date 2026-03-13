import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand,
ScanCommand, UpdateCommand, GetCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import cors from 'cors';
const app = express();
const client = new DynamoDBClient({ region: process.env.REGION });
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.STORAGE_TODOTABLE_NAME || 'todos-dev';
// GraphQL schema definition
const typeDefs = `#graphql
type Todo { id: ID! name: String!
description: String completed: Boolean! }
type Query { getTodos: [Todo] }
type Mutation {
addTodo(name: String!, description: String): Todo
toggleTodo(id: ID!): Todo }`;
// Resolvers — functions that fetch or modify data
const resolvers = {
Query: {
getTodos: async () => {
const result = await docClient.send(
new ScanCommand({ TableName: TABLE_NAME }));
return result.Items || [];
},
},
Mutation: {
addTodo: async (_, { name, description }) => {
const newTodo = { id: uuidv4(), name,
description, completed: false };
await docClient.send(new PutCommand(
{ TableName: TABLE_NAME, Item: newTodo }));
return newTodo;
},
toggleTodo: async (_, { id }) => {
const getResult = await docClient.send(new GetCommand({
TableName: TABLE_NAME, Key: { id } }));
if (!getResult.Item) throw new Error('Todo not found');
const currentCompleted = getResult.Item.completed;
const result = await docClient.send(new UpdateCommand({
TableName: TABLE_NAME, Key: { id },
UpdateExpression: 'SET completed = :c',
ExpressionAttributeValues: { ':c': !currentCompleted },
ReturnValues: 'ALL_NEW' }));
return result.Attributes;
},
},
};
const server = new ApolloServer({ typeDefs, resolvers });
app.use(cors());
app.use(express.json());
const startServer = async () => {
await server.start();
app.use('/graphql', expressMiddleware(server));
};
export { app, startServer };