import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

export default function PaymentRequired() {
  return (
    <Layout>
      <main className="container-section flex min-h-[65vh] items-center justify-center py-16">
        <section className="max-w-xl rounded-2xl border border-border bg-card p-8 text-center shadow-card sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">HTTP 402</p>
          <h1 className="mt-3 text-3xl font-serif font-bold">Membership registration is paused</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We are temporarily not accepting new membership registrations. No application was submitted. Please check back later.
          </p>
          <Button asChild className="mt-7">
            <Link to="/become-a-member">Return to membership information</Link>
          </Button>
        </section>
      </main>
    </Layout>
  );
}
