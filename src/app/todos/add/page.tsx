"use client"

import { useState } from "react"

const AddTodo = () => {
    const [formData, setFormData] = useState({})

    const handleFormData = (field: string, value: string) => {
        setFormData(prevState => ({ ...prevState, [field]: value }))
    }

    const addNewTodo = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/todos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })


            console.log(res)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="w-full h-screen flex justify-center items-center text-2xl font-bold">
            <div className="border-[1px] flex flex-col gap-4 p-5">
                <input placeholder="Enter title" className="border-[1px]" type="text" onChange={(e) => {
                    handleFormData("title", e.target.value)
                }} />
                <input placeholder="Enter description" className="border-[1px]" type="text" onChange={(e) => {
                    handleFormData("description", e.target.value)
                }} />
                <button onClick={addNewTodo}>Click</button>
            </div>
        </div>
    )
}

export default AddTodo