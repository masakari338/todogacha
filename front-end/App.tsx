import React from 'react';
import TaskForm from './TaskForm'; // 作成したファイルを読み込みます

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      {/* TaskFormコンポーネントを表示します */}
      <TaskForm />
    </div>
  );
}

export default App;