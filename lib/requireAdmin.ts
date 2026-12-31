import {NextRequest,NextResponse} from 'next/server';import {verifyToken} from '@/lib/auth';
export async function requireAdmin(req:NextRequest){const token=req.cookies.get('mz_admin')?.value;if(!token||!(await verifyToken(token)))return NextResponse.json({error:'Unauthorized. Please sign in again.'},{status:401});return null}
