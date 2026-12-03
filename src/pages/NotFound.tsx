import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pb-24 pt-[140px] text-center">
        <p className="font-serif text-[96px] font-medium leading-none tracking-[-2px] text-lav-2 tabular sm:text-[128px]">404</p>
        <h1 className="page-title mt-4">This page doesn't exist</h1>
        <p className="subline mt-4 max-w-md">The link may be old, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/impact" className="btn btn-secondary">See our impact</Link>
        </div>
      </section>
    </Layout>
  );
}
