import Link from "next/link";

export default function Header() {
    return (
        <div className="sticky top-0 z-50 w-full">
            <div className="container pt-4">
                <nav className="flex items-center justify-between rounded-2xl bg-blue-100 p-3 shadow-md">
                    <div id="logo" className="lg:ml-3 transition ease-linear active:scale-95">
                        <div className="font-bold text-xl text-[#131313]">
                            LOGO
                        </div>
                    </div>
                    <ul className="flex items-center space-x-14 ">
                        <li><Link className="menu-item font-sans transition-all duration-100 ease-in text-[#131313] hover:text-[#2652E3]" href="/">Previou</Link></li>
                        <li><Link href="/generator">Generator</Link></li>
                        <li><Link href="/blogs">Blogs</Link></li>
                    </ul>
                </nav>
            </div>
        </div>
    );
}   