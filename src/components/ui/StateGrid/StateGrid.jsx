
function StateGrid({ stats }) {

    return (
        <div>
            <div className="s-stats-grid">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="s-stat-card d-flex align-items-center gap-3" key={item.id}>
                            <div className="s-stat-icon s-shopping-bag">
                                <Icon size={25} strokeWidth={1.5} />
                            </div>

                            <div className="right">
                                <h1>{item.value}</h1>
                                <span>{item.title}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default StateGrid
