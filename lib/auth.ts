import { SignJWT, jwtVerify } from 'jose';
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || 'development-only-change-this-secret-mazajnuts');
export async function makeToken(){ return new SignJWT({role:'admin'}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('12h').sign(secret()); }
export async function verifyToken(token:string){ try { await jwtVerify(token,secret()); return true; } catch { return false; } }
