import { Save, X } from "lucide-react";
import { useEffect, useState } from "react";

const TodoForm = ({ isOpen, onClose, onSubmit, editingTodo = null }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onSubmit(formData);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  useEffect(() => {
    if (editingTodo) {
      setFormData({
        title: editingTodo.title || "",
        description: editingTodo.description || "",
        completed: editingTodo.completed || false,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        completed: false,
      });
    }
  }, [editingTodo, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white/40 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 ease-in-out hover:scale-105">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-black-800">
            {editingTodo ? "할 일 수정" : "새 할 일 추가"}
          </h2>
          <button
            className="text-black-400 hover:text-black-600 transition-colors"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-black-700 mb-2">
              제목 *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border border-black-500 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 ease-in-out"
              placeholder="할 일을 입력하세요"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black-700 mb-2">
              설명
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-3 border border-black-500 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition duration-300 ease-in-out"
              placeholder="상세 설명을 입력하세요 (선택사항)"
              rows="3"
            />
          </div>

          {editingTodo && (
            <div className="flex items-center">
              <input
                type="checkbox"
                name="completed"
                id="completed"
                checked={formData.completed}
                onChange={handleChange}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label
                htmlFor="completed"
                className="ml-2 text-sm text-black-700 font-bold"
              >
                완료됨
              </label>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 bg-gray-300 text-gray-700 rounded-lg shadow-md hover:bg-gray-400 focus:outline-none transition duration-300 ease-in-out"
            >
              취소
            </button>
            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 focus:outline-none transition duration-300 ease-in-out flex items-center justify-center gap-2"
            >
              <Save size={16} />
              {editingTodo ? "수정" : "추가"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoForm;
