import Link from "next/link";
import Image from "next/image";
import gitublogo from '../../public/github.webp';
import logo from "../icon.png";

export function Navbar() {



    return (
        <nav className="bg-gray-900 text-white p-5 m-4 rounded-2xl">
            <div className="flex justify-between items-center">

                <Link href="/" className="font-bold text-lg flex items-center gap-1 ">
                    <Image src={logo} alt="logo" width={20} height={20} />
                    TM <span className="text-blue-500">Tasks</span>
                </Link>

                <ul className="flex items-center gap-6">
                    <li>
                        <Link href="/" className="hover:text-blue-400 transition-colors">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className="hover:text-blue-400 transition-colors">
                            About
                        </Link>
                    </li>
                    <li className="border-e-black bg-gray-600 p-2 rounded-2xl  hover:bg-blue-500">
                        <Link target="_blank" href={"https://github.com/jawadahmedkhawaja/todo_app_nextjs.git"} className="flex gap-1.5"> <Image src={gitublogo} alt="github" width={20} height={20} /> Github</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
