import { useNavigate } from "react-router-dom"
import { House, UtensilsCrossed, Mango } from "lucide-react"
import Footer from "../../components/ui/Footer/Footer";

function ErrorPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="s-error-page">
                <div className="s-error-container">
                    <div className="s-error-content">
                        <div className="s-error-logo" style={{display: "none"}}>
                            <span><UtensilsCrossed size={25} /></span>
                            FoodPoint
                        </div>
                        <h1>4<Mango size={95} strokeWidth={3.5} />4</h1>
                        <h2>Page not found</h2>
                        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                        <button className="s-btn s-error-back-btn" onClick={() => navigate("/")}>
                            <span><House size={16} /></span>
                            Back to dashboard
                        </button>
                    </div>
                </div>
            </section>

                <Footer/>
        </div>
    )
}

export default ErrorPage
