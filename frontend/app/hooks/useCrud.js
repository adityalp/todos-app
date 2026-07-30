'use client';

import { useCallback, useEffect, useState } from 'react';

export default function useCrud({
  fetchAll,
  createItem,
  updateItem,
  deleteItem,
  onSuccess,
  onError,
  enabled = true,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadItems = useCallback(async (params = '') => {
    if (!enabled) return;

    setLoading(true);
    setError('');

    try {
      const data = await fetchAll(params);
      setItems(data);
    } catch (err) {
      const message = err.message || 'Unable to load data';
      setError(message);
      onError?.(message);
    } finally {
      setLoading(false);
    }
  }, [enabled, fetchAll, onError]);

  const addItem = useCallback(async (formData) => {
    try {
      setError('');
      const createdItem = await createItem(formData);
      if (createdItem) {
        setItems((current) => [createdItem, ...current]);
        onSuccess?.(createdItem);
      }
    } catch (err) {
      const message = err.message || 'Unable to create item';
      setError(message);
      onError?.(message);
    }
  }, [createItem, onError, onSuccess]);

  const updateItemById = useCallback(async (item) => {
    try {
      setError('');
      const updatedItem = await updateItem(item);
      if (updatedItem) {
        setItems((current) => current.map((entry) => (entry.id === item.id ? updatedItem : entry)));
        onSuccess?.(updatedItem);
      }
    } catch (err) {
      const message = err.message || 'Unable to update item';
      setError(message);
      onError?.(message);
    }
  }, [onError, onSuccess, updateItem]);

  const deleteItemById = useCallback(async (id) => {
    try {
      setError('');
      await deleteItem(id);
      setItems((current) => current.filter((item) => item.id !== id));
      onSuccess?.(id);
    } catch (err) {
      const message = err.message || 'Unable to delete item';
      setError(message);
      onError?.(message);
    }
  }, [deleteItem, onError, onSuccess]);

  useEffect(() => {
    if (!enabled) {
      setError('');
      return;
    }

    loadItems();
  }, [enabled, loadItems]);

  return {
    items,
    loading,
    error,
    addItem,
    updateItemById,
    deleteItemById,
  };
}
