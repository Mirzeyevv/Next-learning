import TodoCard from "@/components/todos/TodoCard"

const Todos = async () => {
    const res = await fetch("http://localhost:3000/api/todos", {
        headers: { "Content-Type": "application/json" },
    })
    const { todos } = await res.json()


    return (
        <div className='w-full min-h-screen h-fit grid grid-cols-4 gap-5 p-5'>
            {todos.map((todo: any) => <TodoCard key={todo._id} todo={todo} />)}
        </div>
    )
}

export default Todos