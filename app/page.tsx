'use client';

import { useState } from 'react';
import TodoList from '@/components/TodoList';
import AddTodo from '@/components/AddTodo';
import FilterBar from '@/components/FilterBar';

export type Priority = 'low' | 'medium' | 'high';
export type Filter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: '1',
      text: 'Build an awesome todo app',
      completed: true,
      priority: 'high',
      createdAt: new Date(),
    },
    {
      id: '2',
      text: 'Learn Next.js 14',
      completed: false,
      priority: 'medium',
      createdAt: new Date(),
    },
    {
      id: '3',
      text: 'Style with Tailwind CSS',
      completed: false,
      priority: 'low',
      createdAt: new Date(),
    },
  ]);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string, priority: Priority) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 mb-2">
            My Todos
          </h1>
          <p className="text-gray-500 text-sm">
            {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-violet-100 overflow-hidden">
          {/* Add Todo */}
          <div className="p-6 border-b border-gray-100">
            <AddTodo onAdd={addTodo} />
          </div>

          {/* Filter Bar */}
          <div className="px-6 pt-4">
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
            />
          </div>

          {/* Todo List */}
          <div className="px-6 pb-6">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          </div>

          {/* Footer */}
          {completedCount > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={clearCompleted}
                className="text-sm text-red-400 hover:text-red-600 transition-colors font-medium"
              >
                Clear completed ({completedCount})
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          Click a task to mark it complete · Double-click to edit
        </p>
      </div>
    </main>
  );
}
