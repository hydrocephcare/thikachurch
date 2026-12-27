import { Link } from "react-router-dom";
import Seo from "@/components/Seo";

// Prerendered to dist/404.html, which Cloudflare Pages serves with a real 404 status.
export default function NotFound() {
  return (
    <section className="wrap py-24 md:py-32">
      <Seo title="Page not found | KenyaAdverts" description="This page does not exist or has been removed." path="/404" noindex />
      <h1 className="h1">This page does not exist</h1>
      <p className="lede mt-5 max-w-xl">It may have been removed. KenyaAdverts.co.ke now builds websites. If you were looking for a classified ad, try our marketplace.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-main">Go to the homepage</Link>
        <a href="https://www.kenyaadverts.com" className="btn-line">Open the marketplace</a>
      </div>
      <p className="mt-8">Or see our <Link to="/services" className="link">services</Link>, <Link to="/pricing" className="link">prices</Link> and <Link to="/blog" className="link">guides</Link>.</p>
    </section>
  );
}
