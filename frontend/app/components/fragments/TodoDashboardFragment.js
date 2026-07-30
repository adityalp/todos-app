'use client';

import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../elements/Button';
import Card from '../elements/Card';
import Input from '../elements/Input';
import useCrud from '@/app/hooks/useCrud';
import { todoService } from '@/app/services/todoService';
import { Trash2 } from "lucide-react";
import Cookies from "js-cookie";
import { logout } from '@/app/lib/utils/helper';

export default function TodoDashboardFragment() {
  const [authUser, setAuthUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    try {
      const userData = Cookies.get('userData');
      setAuthUser(JSON.parse(userData));
    } catch (error) {
      console.error('Failed to read user data', error);
    }
  }, []);

  const fetchAllTodos = useCallback(async () => {
    if (!authUser?.id) return [];
    return todoService.getTodos(authUser.id);
  }, [authUser?.id]);

  const createTodo = useCallback(async ({ title }) => {
    if (!authUser?.id) return null;

    const createdTodo = await todoService.createTodo({ user_id: authUser.id, title: title.trim() });
    return createdTodo ? { ...createdTodo, is_completed: Boolean(createdTodo.is_completed) } : null;
  }, [authUser?.id]);

  const updateTodo = useCallback(async (todo) => {
    const updatedTodo = await todoService.updateTodo({ id: todo.id, isCompleted: !todo.is_completed });
    return updatedTodo ? { ...todo, ...updatedTodo, is_completed: Boolean(updatedTodo.is_completed) } : null;
  }, []);

  const deleteTodo = useCallback(async (id) => {
    await todoService.deleteTodo(id);
  }, []);

  const {
    items: todos,
    loading,
    error,
    addItem,
    updateItemById,
    deleteItemById,
  } = useCrud({
    enabled: Boolean(authUser?.id),
    fetchAll: fetchAllTodos,
    createItem: createTodo,
    updateItem: updateTodo,
    deleteItem: deleteTodo,
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { title: '' } });

  const pendingCount = todos.filter((todo) => !todo.is_completed).length;
  const completedCount = todos.filter((todo) => todo.is_completed).length;

  const addTodos = async (formData) => {
    const customPayload = { user_id: authUser?.id, title: formData.title };
    const created = await addItem(customPayload);

    if (created !== null && created !== false) {
      reset();
      setShowModal(false);
    }
  };

  const updateTodos = async (todo) => {
    await updateItemById(todo);
  };

  const deleteTodos = async (id) => {
    await deleteItemById(id);
  };

  return (
    <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm">
      <header className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <p className="text-sm text-gray-500">Welcome back</p>
          <h1 className="text-2xl font-semibold">
            {authUser?.name ? `${authUser.name}'s Todos` : authUser?.username ? `${authUser.username}'s Todos` : 'Todos Dashboard'}
          </h1>
        </div>
        <Button onClick={logout} className="bg-red-500 px-3 py-1 text-white text-sm cursor-pointer hover:bg-red-600">
          Logout
        </Button>
      </header>

      {error ? <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</div> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Todos</h2>
            <Button onClick={() => setShowModal(true)} className='text-sm cursor-pointer'>
              Add Todo
            </Button>
          </div>

          {loading ? (
            <p className="text-sm text-gray-500">Loading todos...</p>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo) => (
                <li key={todo.id} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-3">
                  <label className="flex flex-1 items-center gap-3">
                    <input
                      type="checkbox"
                      checked={Boolean(todo.is_completed)}
                      onChange={() => updateTodos(todo)}
                    />
                    <span className={todo.is_completed ? 'text-gray-400 line-through' : 'text-gray-700'}>
                      {todo.title}
                    </span>
                  </label>
                  <button onClick={() => deleteTodos(todo.id)} className="ml-3 text-sm cursor-pointer">
                    <Trash2 size={18} color="#ff0000" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="mb-3 text-lg font-semibold">Quick Summary</h2>
          <div className="space-y-3">
            <div className="rounded-lg bg-blue-50 p-3">
              <p className="text-sm text-blue-700">{pendingCount} tasks still pending</p>
            </div>
            <div className="rounded-lg bg-green-50 p-3">
              <p className="text-sm text-green-700">{completedCount} task completed</p>
            </div>
          </div>
        </Card>
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-black">Add New Todo</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit(addTodos)} className="space-y-3">
              <Input
                type="text"
                placeholder="Title"
                error={errors.title?.message}
                {...register('title', {
                  required: 'Todo title is required',
                  minLength: {
                    value: 3,
                    message: 'Todo title must be at least 3 characters',
                  },
                })}
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="submit" className="text-sm cursor-pointer">Save Todo</Button>
                <Button type="button" variant="secondary" className="text-sm cursor-pointer" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
