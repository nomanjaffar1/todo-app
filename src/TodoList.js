import { useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation, useQuery } from '@apollo/client/react';

const GET_TODOS = gql`
  query GetTodos {
    getTodos {
      id
      name
      description
      completed
    }
  }
`;

const ADD_TODO = gql`
  mutation AddTodo($name: String!, $description: String) {
    addTodo(name: $name, description: $description) {
      id
      name
      description
      completed
    }
  }
`;

const TOGGLE_TODO = gql`
  mutation ToggleTodo($id: ID!) {
    toggleTodo(id: $id) {
      id
      completed
    }
  }
`;

export default function TodoList() {
  const { loading, error, data } = useQuery(GET_TODOS);
  const [addTodo] = useMutation(ADD_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });
  const [toggleTodo] = useMutation(TOGGLE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  if (loading) return <p>Loading todos…</p>;
  if (error) return <p>Error loading todos: {error.message}</p>;

  const todos = data?.getTodos ?? [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;

    await addTodo({
      variables: { name: name.trim(), description: description.trim() || null },
    });

    setName('');
    setDescription('');
  };

  const handleToggle = async (id) => {
    await toggleTodo({ variables: { id } });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
        <div>
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Buy groceries"
              required
            />
          </label>
        </div>
        <div>
          <label>
            Description
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
            />
          </label>
        </div>
        <button type="submit">Add todo</button>
      </form>

      {todos.length === 0 ? (
        <p>No todos yet — add one above.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                {todo.name}
              </label>
              {todo.description ? <div style={{ fontSize: '0.9em' }}>{todo.description}</div> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
