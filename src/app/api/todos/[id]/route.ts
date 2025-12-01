import { NextResponse } from "next/server";
import { connectDB } from "@/utils/mongodb.js"
import { Todo } from "@/models/todo.model.js"

export async function DELETE(req: any, { params }: any) {
    try {
        await connectDB()
        await Todo.findByIdAndDelete(params.id)
        return NextResponse.json({ message: "Todo successfully deleted" })
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 })
    }
}

export async function PUT(req: any, { params }: any) {
    try {
        await connectDB()
        const body = await req.json()
        const updated = await Todo.findByIdAndUpdate(params.id, body)
        return NextResponse.json({ message: "Todo successfully updated", todo: updated })
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 })
    }
}