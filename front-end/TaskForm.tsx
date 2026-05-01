import React, { useState } from 'react';
import { Plus, Trash2, Sparkles } from 'lucide-react';

// タスクの型定義
type Task = {
  id: number;
  content: string;
};

export default function TaskForm() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputTask, setInputTask] = useState('');

  // タスクを追加する関数
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputTask.trim() === '') return;

    const newTask: Task = {
      id: Date.now(), // ユニークなIDを現在時刻で生成
      content: inputTask,
    };

    setTasks([...tasks, newTask]);
    setInputTask(''); // 入力欄をクリア
  };

  // タスクを削除する関数
  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md space-y-6">
      <div className="flex items-center space-x-2">
        <Sparkles className="text-yellow-500" />
        <h1 className="text-xl font-bold text-gray-800">やりたいことリスト</h1>
      </div>

      {/* タスク入力フォーム */}
      <form onSubmit={handleAddTask} className="flex space-x-2">
        <input
          type="text"
          value={inputTask}
          onChange={(e) => setInputTask(e.target.value)}
          placeholder="やりたいことを入力（例: 英語の勉強）"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center space-x-1 hover:bg-indigo-700 transition"
        >
          <Plus size={18} />
          <span>追加</span>
        </button>
      </form>

      {/* タスク一覧表示エリア */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 mb-2">
          現在のタスク数: {tasks.length}個
        </h2>
        {tasks.length === 0 ? (
          <p className="text-gray-400 text-center py-4 bg-gray-50 rounded-lg">
            まだタスクがありません。追加してみましょう！
          </p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center px-4 py-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="text-gray-700">{task.content}</span>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-red-500 hover:text-red-700 transition p-1 rounded"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}