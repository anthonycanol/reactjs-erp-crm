import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function DefaultLayout(){
    return (
        <div>
            <div>
                <Header />
            </div>
            <div className="relative">
                <Outlet />
            </div>
        </div>
    )
}