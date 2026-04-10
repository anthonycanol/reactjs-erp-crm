import { Link } from "react-router-dom";

export default function Header(){
    return (
        <header>
            <div className="flex items-center gap-2">
                    <Link className="uppercase" to="login">Login</Link>
                </div>
        </header>
    )
}