import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createNote } from "../features/notesSlice";
import { noteValidateSchema } from "./validators/notesValidate";
import toast from "react-hot-toast";

const NotesForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [picture, setPicture] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setPicture(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await noteValidateSchema.validate({ title, description, picture }, { abortEarly: false });

            dispatch(createNote({ title, description, picture }));

            toast.success("Note created successfully");

            setTimeout(() => {
                navigate("/sideNavbar");
            }, 1500);


            setTitle("");
            setDescription("");
            setPicture(null);
            setPreview(null);

        } catch (err) {
            err.errors.forEach((msg) => toast.error(msg));
        }
    };


    return (
        <div className="flex justify-center pt-10">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow w-full max-w-md"
            >
                <h3 className="text-lg font-bold mb-4">Create Note</h3>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full mb-3 p-2 border rounded h-24"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="mb-3"
                />

                {preview && (
                    <img
                        src={preview}
                        alt="preview"
                        className="w-full h-32 object-cover mb-3 rounded"
                    />
                )}

                <button className="w-full bg-indigo-600 text-white p-2 rounded">
                    Save Note
                </button>
            </form>
        </div>
    );
};

export default NotesForm;
