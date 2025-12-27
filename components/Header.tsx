"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const Header = () => {
    const pathname = usePathname();

    return (
        <header>
            <div className="flex justify-between items-center h-full py-6 md:py-12 mx-auto px-4 sm:px-6 max-w-360 w-full space-y-6 md:space-y-6">
                <Link href="/">
                    Crypto Search
                </Link>
                <nav>
                    <Link href="/" className={cn('nav-link', {'is-active': pathname === '/', 'is-home':true})}>Home</Link>
                    <p>Search Modal</p>
                    <Link href="/coins" className={cn('nav-link', {'is-active': pathname === '/coins'})}>All Coins</Link>
                </nav>
            </div>
        
        </header>
    )
}

export default Header
