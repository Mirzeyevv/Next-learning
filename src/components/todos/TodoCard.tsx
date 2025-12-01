"use client"

const TodoCard = ({ todo }: any) => {

    const handleDelete = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/todos/${todo._id}`, {
                // headers: {
                //     "Content-Type": "application/json"
                // },
                method: "DELETE"
            })

            res.status === 200 && alert("Todo successfully deleted")
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div key={todo._id} className="border w-full h-full p-5 flex flex-col gap-5 relative">
            <button onClick={handleDelete} className="p-3 absolute top-0 right-0 bg-red-600 text-white">X</button>
            <h3 className="text-2xl font-bold">{todo.title}</h3>
            <p>{todo.description}</p>
        </div>
    )
}

export default TodoCard