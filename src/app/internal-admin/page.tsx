import { redirect } from 'next/navigation';
export default function InternalAdminRedirect() { redirect('/secure-admin'); }
