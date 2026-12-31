import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import Product from '@/models/Product';
export async function GET(){try{await connectDB();const items=await Product.find({active:true}).sort({featured:-1,createdAt:-1}).lean();return NextResponse.json(items)}catch(e){return NextResponse.json([], {status:200})}}
