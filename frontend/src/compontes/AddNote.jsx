import { Plus } from "lucide-react";
import { Link } from 'react-router-dom'

const AddNote = () => (
  <div className="mb-6 flex justify-between items-center">
    <h3 className="text-xl font-semibold text-gray-800">My Notes</h3>
   <Link to="/notesFrom">
    <button
      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg"
    >
      <Plus size={18} />
      Add Note
    </button>
    </Link>
  </div>
);

export default AddNote;
