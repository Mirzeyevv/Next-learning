import Link from "next/link";

const Users = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  console.log(data);
  return (
    <div className="w-full h-screen grid grid-cols-4 gap-4 p-4">
      {data.map((user: any) => (
        <Link
          href={`/users/${user.id}`}
          key={user.id}
          className="w-full h-full"
        >
          <div
            key={user.id}
            className=" w-full h-full border p-4 rounded shadow"
          >
            <h2 className="font-bold text-lg mb-2">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Users;
