import UserCard from "@/components/users/UserCard";
const UserDetails = async ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const data = await res.json();

  return <div>
    <UserCard user={data} />
  </div>;
};

export default UserDetails;