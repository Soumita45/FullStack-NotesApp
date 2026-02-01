import React from 'react'

const Profile = () => {
    return (
        <div>

            <div className="max-w-2xl mx-auto">
                <div className="bg-white p-4 lg:p-8 rounded-lg shadow-md border border-gray-200">

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 lg:gap-6 mb-6">
                        <div className="w-20 h-20 lg:w-24 lg:h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl lg:text-3xl font-bold">
                            {userProfile.avatar}
                        </div>

                        <div className="text-center sm:text-left">
                            <h3 className="text-xl lg:text-2xl font-bold text-gray-800">
                                {userProfile.name}
                            </h3>
                            <p className="text-sm lg:text-base text-gray-600 break-all">
                                {userProfile.email}
                            </p>
                            <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs lg:text-sm font-semibold">
                                {userProfile.role}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Input label="Full Name" value={userProfile.name} />
                        <Input label="Email Address" value={userProfile.email} />
                        <Input label="Role" value={userProfile.role} />

                        <div className="pt-4">
                            <button
                                disabled={userProfile.role === "Guest"}
                                className="w-full sm:w-auto px-6 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
                            >
                                Edit Profile (Design Only)
                            </button>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Profile
