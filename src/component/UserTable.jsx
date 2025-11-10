import React from "react";

export default function UserTable({ users }) {
  return (
    <div className="w-full flex justify-center mt-10 mb-10 px-4">
      <div className="w-full bg-white rounded-xl shadow-lg border overflow-hidden">
        <div className="hidden sm:grid grid-cols-4 text-center text-sm text-black bg-gray-100 py-2 border-b">
          <p>Name</p>
          <p>Gender</p>
          <p>Language</p>
          <p>Email</p>
        </div>

        {users.map((user, index) => (
          <div
            key={index}
            className="grid sm:grid-cols-4 grid-cols-1 text-center text-sm text-gray-700 border-b last:border-b-0"
          >
            <div className="hidden sm:flex items-center gap-3 pl-6 py-2">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-400"
              />
              <span>{user.name}</span>
            </div>

            <div className="sm:hidden flex flex-col items-start gap-1 py-3 px-4 text-left">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-400"
                />
                <span className="font-medium text-black">{user.name}</span>
              </div>
              <p className="text-gray-600 text-sm">Gender: {user.gender}</p>
              <p className="text-gray-600 text-sm">Language: {user.language}</p>
              <p className="text-gray-600 text-sm">Email: {user.email}</p>
            </div>

            <p className="hidden sm:block py-2">{user.gender}</p>
            <p className="hidden sm:block py-2">{user.language}</p>
            <p className="hidden sm:block py-2">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
