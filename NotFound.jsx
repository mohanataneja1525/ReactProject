
import { Link } from "react-router-dom";
export default function NotFound(){return <div className="not-found"><div className="big-404">404</div><h2>Page not found</h2><p className="muted">That StudyOS page does not exist.</p><Link className="primary-btn" to="/dashboard">Back to dashboard</Link></div>}
