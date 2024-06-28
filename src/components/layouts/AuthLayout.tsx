import { PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
    return (
        <div className="w-full h-screen flex items-center justify-center bg-green-300">
            {children}
        </div>
    )
}