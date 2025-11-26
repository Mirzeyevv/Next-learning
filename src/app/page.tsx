import { redirect } from "next/navigation";

const Home =  () => {

  return (
    redirect('/users')
  );
}

export default Home;