/* eslint-disable react/prop-types */
export default function UserDetailes({user}) {
  return (
    <li className="p-4 border rounded-md shadow-md bg-white w-1/5">
      <h2 className="text-lg font-bold">Name:{user.name}</h2>
      <p className="text-sm text-gray-600">Email:{user.email}</p>
      <p className="text-sm text-gray-500">Number:{user.phone}</p>
    </li>
  );
}
