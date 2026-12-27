import "./Breadcrumb.css"

function Breadcrumb({ items = [] }) {

    return (
        <div className="s-breadcrumb">
            <div className="s-breadcrumb-container">
                {items.map((item, index) => (
                    <div
                        className={`s-breadcrumb-item`}
                        key={index}
                    >
                        <button
                            onClick={item.onClick}
                            disabled={index === items.length - 1}
                        >
                            {item.label}

                            {index !== items.length - 1 && (
                                <span className="s-breadcrumb-slash"> / </span>
                            )}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Breadcrumb;
