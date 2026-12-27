import { Search, Funnel, ChevronDown } from "lucide-react"

function TableControl({ search, setSearch, placeholderText }) {
    return (
        <div>
            <div className="s-table-header-control">
                <div className="table-search-box">
                    <span><Search size={16} /></span>
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={placeholderText} />
                </div>
                <div className="table-filter-group">
                    <div className="s-sort-filter">
                        <Funnel className="sort-icon" size={18} />

                        <select name="sort" id="sort">
                            <option value="">Filter</option>
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>

                        <ChevronDown className="select-arrow" size={18} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TableControl
