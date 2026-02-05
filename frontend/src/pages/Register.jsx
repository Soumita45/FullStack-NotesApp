import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../features/userSlice'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { userValidateSchema } from '../compontes/validators/userValidate'

const Register = () => {

    const [userName, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading } = useSelector((state) => state.user)
    const dispatch = useDispatch()

    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = {
            userName,
            email,
            password,
        };

        try {
           
            await userValidateSchema.validate(formData, { abortEarly: false });
            const res = await dispatch( registerUser(formData) ).unwrap();

            toast.success(res.massege || "Registered successfully");

            setName("");
            setEmail("");
            setPassword("");

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {

            if (err.name === "ValidationError") {
                err.errors.forEach((msg) => {
                    toast.error(msg);
                });
            }
            else {
                toast.error(err?.message || "Something went wrong");
            }
        }
    };

    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex items-center justify-center p-2">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-semibold text-gray-800 mb-0">
                                Create Account
                            </h1>
                            <p className="text-gray-500 text-sm">
                                Sign up to get started
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-0">
                                    User Name
                                </label>
                                <input
                                    value={userName}
                                    onChange={(e) => setName(e.target.value)}
                                    type="text"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                    placeholder="Enter your username"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-0">
                                    Email Address
                                </label>
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-0">
                                    Password
                                </label>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                    placeholder="••••••••"
                                />
                            </div>


                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                            >
                                {loading ? "Sending email..." : "Create Account"}
                            </button>

                            <div className="text-center pt-0">
                                <p className="text-gray-600 text-sm">
                                    Already have an account?{' '}
                                    <Link to="/login">
                                        <button
                                            type="button"
                                            className="text-blue-500 font-medium hover:text-blue-600 transition-colors"
                                        >
                                            Sign In
                                        </button>
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
