import { Header } from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-200">
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
    );
}