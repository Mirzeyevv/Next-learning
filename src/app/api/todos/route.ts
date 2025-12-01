import { NextResponse } from "next/server";
import { connectDB } from "@/utils/mongodb.js"
import { Todo } from "@/models/todo.model.js"

export async function GET(req: any) {
    try {
        await connectDB()
        const { searchParams } = new URL(req.url)
        const searchterm = searchParams.get("searchterm")

        let todos
        if (searchterm) {
            todos = await Todo.find({
                $or: [
                    { title: { $regex: searchterm, $options: "i" } },
                    { description: { $regex: searchterm, $options: "i" } },
                ]
            })
        } else {
            todos = await Todo.find()

        }

        return NextResponse.json({ todos })
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 })
    }
}

export async function POST(req: any) {
    try {
        await connectDB()
        const body = await req.json()
        console.log("Post request: ", body)
        const todo = await Todo.create(body)
        await todo.save()
        return NextResponse.json({ todo })
    } catch (error: any) {
        return NextResponse.json({ message: error.message })
    }
}