import { Link, useLocation } from "react-router-dom";
import {
    Cookie,
    LayoutGridCircles,
    ShoppingBag,
    Bolt,
    Utensils,
    CircleQuestionMark,
    User,
    Users,
    Star,
    TagPlus,
    Wallet,
} from "lucide-react";

const sidebarItems = [
    {
        title: "WORKSPACE",
        items: [
            { key: "/", icon: LayoutGridCircles, title: "Dashboard" },
            { key: "/products", icon: Utensils, title: "Products" },
            { key: "/categories", icon: TagPlus, title: "Categories" },
            { key: "/orders", icon: ShoppingBag, title: "Orders" },
            { key: "/customers", icon: Users, title: "Customers" },
            { key: "/payments", icon: Wallet, title: "Payments" },
            { key: "/reviews", icon: Star, title: "Reviews" },
        ],
    },
    {
        title: "PREFERENCES",
        items: [
            { key: "/accounts", icon: User, title: "Account" },
            { key: "/settings", icon: Bolt, title: "Settings" },
            { key: "/helps", icon: CircleQuestionMark, title: "Help Desk" },
        ],
    },
];

function Sidebar({ collapse }) {
    const location = useLocation();

    return (
        <div className={`sidebar ${collapse ? "collapsed px-0" : ""}`}>
            <div className="sidebar-layout">

                <div className={`sidebar-nav-logo ${collapse ? "justify-content-center gap-0" : ""}`}>
                    <span className="sidebar-nav-logo-icon">
                        <Cookie size={25} />
                    </span>
                    <p>{!collapse ? "foodpoint" : ""}</p>
                </div>

                <nav className={`sidebar-menu ${collapse ? "px-2" : ""}`}>
                    {sidebarItems.map((section) => (
                        <div key={section.title}>
                            <span
                                className="sidebar-section-title"
                                style={{
                                    visibility: collapse ? "hidden" : "",
                                    overflow: collapse ? "hidden" : "",
                                }}
                            >
                                {section.title}
                            </span>

                            {section.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.key}
                                        to={item.key}
                                        className={`sidebar-nav-links ${collapse ? "justify-content-center gap-0" : ""
                                            } ${location.pathname === item.key ? "active" : ""
                                            }`}
                                    >
                                        <div className="sidebar-nav-single-link">
                                            <span style={{ marginRight: collapse ? "0" : "" }}><Icon size={18} strokeWidth={2} /></span>
                                            <p>{!collapse ? item.title : ""}</p>
                                        </div>

                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

            </div>
        </div>
    );
}

export default Sidebar;
