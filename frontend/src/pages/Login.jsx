import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../features/userSlice'


const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()

    const navigate=useNavigate()
    const handelSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("All fields are required");
            return;
        }
        try {
            const res = await dispatch(loginUser({ email, password })).unwrap()
            toast.success(res.massege);
            setEmail("")
            setPassword("")
            setTimeout(() => {
              navigate("/sideNavbar")  
            }, 1200);
        } catch (error) {
            toast.error(error);
        }

    }

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                                Welcome Back
                            </h1>
                            <p className="text-gray-500 text-sm">
                                Sign in to your account
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handelSubmit}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                    placeholder="••••••••" />
                            </div>

                            <button
                                type="submit" 
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                                Sign In
                            </button>

                            <div className="text-center pt-4">
                                <p className="text-gray-600 text-sm">
                                    Don't have an account?{' '}
                                    <Link to="/register">
                                        <button
                                            type="button"
                                            className="text-blue-500 font-medium hover:text-blue-600 transition-colors">
                                            Sign Up
                                        </button>
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Login
