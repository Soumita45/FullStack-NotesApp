import { useState } from "react";
import { useDispatch } from "react-redux";
import { noteValidateSchema } from "./validators/notesValidate";
import toast from "react-hot-toast";
import { updateNotes } from "../features/notesSlice";

const UpdateModal = ({ note, onClose }) => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const data = { title, description };

    try {
      await noteValidateSchema.validate(data, { abortEarly: false });

      dispatch(updateNotes({ id: note._id, data }))
        .unwrap()
        .then(() => {
          toast.success("Note updated successfully");
          onClose();
        })
        .catch((err) => {
          toast.error(err || "Update failed");
        });
    } catch (err) {
      err.errors?.forEach((msg) => toast.error(msg));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded w-full max-w-md"
      >
        <h3 className="text-lg font-bold mb-4">Update Note</h3>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          placeholder="Title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          placeholder="Description"
        />

        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-indigo-600 text-white p-2 rounded">
            Update
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-300 p-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateModal;
