import { Trash2, FileText, NotebookPen } from "lucide-react";
import { useState } from "react";
import DeleteModal from "./DeleteModal";
import UpdateModal from "./UpdateModal";


const NotesList = ({ notes }) => {
    const [delModel, setDelModel] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [edit, setEdit] = useState(false)
    const [selectedNote, setSelectedNote] = useState(null);

    if (!notes || notes.length === 0) {
        return (
            <div className="text-center py-10 bg-white rounded-lg shadow border">
                <FileText className="mx-auto text-gray-400 mb-3" size={40} />
                <p className="text-gray-500">No notes yet</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {notes.map((note) => (
                <div
                    key={note._id}
                    className="bg-white p-2 rounded-xl shadow-sm border hover:shadow-md transition"
                >
                    {/* HEADER */}
                    <div className="flex items-center gap-3 mb-2">
                        {note.picture ? (
                            <img
                                src={note.picture}
                                alt={note.title}
                                className="w-12 h-12 rounded-full object-cover border"
                            />
                        ) : (
                            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                                N
                            </div>
                        )}

                        <div className="flex-1">
                            <h4 className="font-semibold text-sm truncate">
                                {note.title}
                            </h4>
                            <p className="text-xs text-gray-400">
                                {new Date(note.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {note.description}
                    </p>

                    {/* ACTION */}
                    <div className="flex gap-3 ">
                        <button
                            onClick={() => {
                                setSelectedId(note._id);
                                setDelModel(true);
                            }}
                            className="flex items-center gap-1 font-bold text-red-500 text-xs hover:text-red-600"
                        >
                            <Trash2 size={14} />
                            Delete
                        </button>
                        <button
                            onClick={() => {
                                setSelectedNote(note);
                                setEdit(true);
                            }}
                            className="flex items-center gap-1 font-bold text-green-500 text-xs hover:text-green-600"
                        >
                            <NotebookPen size={14} />
                            Update
                        </button>
                    </div>
                </div>
            ))}

            {/* DELETE MODAL */}
            {delModel && (
                <DeleteModal
                    setDelModel={setDelModel}
                    todoId={selectedId}
                />
            )}
            {edit && selectedNote && (
                <UpdateModal
                    note={selectedNote}
                    onClose={() => setEdit(false)}
                />
            )}
        </div>
    );
};

export default NotesList;
