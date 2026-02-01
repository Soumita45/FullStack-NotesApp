import { useEffect } from "react";
// import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateNotes } from "../features/notesSlice";

const UpdateModal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // const { register, handleSubmit, setValue } = useForm();

  // ✅ Get todo list from redux
  const todos = useSelector((state) => state.todo.todos);

  // ✅ Find todo by id (like delete modal)
  const currentTodo = todos.find((t) => t._id === id);

  // ✅ Auto-fill form
  useEffect(() => {
    if (currentTodo) {
      setValue("title", currentTodo.title);
    }
  }, [currentTodo, setValue]);

  // ✅ Submit update
  const onSubmit = async (data) => {
    await dispatch(updateNotes({ id, data }));
    navigate("/");
  };

  // ✅ Safety check
  if (!currentTodo) {
    return <p className="text-center mt-10">Todo not found</p>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="max-w-xl mx-auto mt-16 border rounded-lg bg-white p-8">

        <label className="block text-sm font-semibold text-gray-600">
          Title
        </label>

        <input
          {...register("title", { required: "Title is required" })}
          className="w-full rounded border px-3 py-2"
        />

        <div className="flex justify-center gap-5 mt-6">
          <button className="bg-indigo-500 px-6 py-2 text-white rounded">
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-400 px-6 py-2 text-white rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default UpdateModal;
