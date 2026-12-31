'use client'
import Dashboard from "@/components/dashboard/Dashboard"
import { authClient } from "@/lib/auth-client";

export default function DashboardPage() {
    const {data: session, isPending} = authClient.useSession();

    console.log('Current Session:', session);
    
    if (isPending) {
        return <div>
            Loading Workspace...
        </div>;
    }

    return <Dashboard />;
} 
