import { Plus } from "lucide-react";

function PageHeader({
    title,
    description,
    buttonText,
    onButtonClick
}) {
    return (
        <div className="page-header">
            <div className="page-header-titlebar d-flex justify-content-between">
                <div className="left">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                <div className="right">
                    <button
                        onClick={onButtonClick}
                        className="s-btn s-dark-btn"
                    >
                        <span>
                            <Plus size={25} strokeWidth={1.5} />
                        </span>
                        {buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PageHeader;