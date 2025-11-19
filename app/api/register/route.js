import User from "@/models/User";  
import connectToDatabase from "@/lib/db";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await connectToDatabase();
        const { name, email, password } = await request.json();
        const userExistance = await User.findOne({ email });
        if (userExistance) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
        
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }

}