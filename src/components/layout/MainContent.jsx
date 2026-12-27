import {
    ChevronLeft,
    ChevronRight,
    Bell,
    Search,
    Bolt,
    Moon
} from "lucide-react";

import { Outlet } from "react-router-dom";

function MainContent({ collapse, setCollapse }) {
    return (
        <div className={`main-content ${collapse ? "sidebar-collapsed" : ""}`}>

            <div className="main-navbar">
                <div className="left">
                    <button
                        onClick={() => setCollapse(!collapse)}
                        className="navbar-icon"
                    >
                        {!collapse ? (
                            <ChevronLeft size={20} strokeWidth={1.3} />
                        ) : (
                            <ChevronRight size={20} strokeWidth={1.3} />
                        )}
                    </button>
                </div>

                <div className="right">
                    <div className="s-searchbar">
                        <input type="text" placeholder="Search anything..." />
                        <button>
                            <Search size={20} strokeWidth={1.3} />
                        </button>
                    </div>
                    <button className="navbar-icon">
                        <Moon size={20} strokeWidth={1.3} />
                    </button>

                    <button className="navbar-icon bell-icon">
                        <Bell size={20} strokeWidth={1.3} />
                        <span className="bell-notification"></span>
                    </button>

                    <button className="navbar-icon">
                        <Bolt size={20} strokeWidth={1.3} />
                    </button>


                    <div className="user-profile">
                        <img
                            src="https://i.pinimg.com/1200x/93/00/b7/9300b73eeb9ef676b8c6f349acb568d7.jpg"
                            alt="Profile"
                        />
                    </div>
                </div>
            </div>

            <main>
                <Outlet />
            </main>

        </div>
    );
}

export default MainContent;