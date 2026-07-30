import { api } from '@/app/lib/utils/api';

export const todoService = {
  getTodos: async (userId) => {
    const res = await api(`/todos.php?user_id=${userId}`);
    return res?.data || [];
  },

  createTodo: async ({ user_id, title }) => {
    const res = await api('/todos.php', {
      method: 'POST',
      body: JSON.stringify({ user_id, title, is_completed: false }),
    });
    return res?.data;
  },

  updateTodo: async ({ id, isCompleted }) => {
    const res = await api(`/todos.php?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify({ is_completed: isCompleted }),
    });
    return res?.data;
  },

  deleteTodo: async (id) => {
    await api(`/todos.php?id=${id}`, { method: 'DELETE' });
  },
};
