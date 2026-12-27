import { ChevronLeft, ChevronRight } from "lucide-react"

function TablePaginator() {
    return (
        <div>
            <div className="s-table-footer-control">
                <div className="left">
                    <p>Showing 1 to 10 of 50 entries</p>
                </div>
                <div className="right">
                    <div className="s-pagination">
                        <span><ChevronLeft size={16} /></span>
                        <p className="active">1</p>
                        <p>2</p>
                        <span><ChevronRight size={16} /></span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TablePaginator
