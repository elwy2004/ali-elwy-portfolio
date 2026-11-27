import TLink from "@/components/TLink";

export default function NotFound() {
  return (
    <section className="nf">
      <div>
        <h1 className="display">404</h1>
        <p className="serif" style={{ fontSize: "var(--fs-m)", margin: "10px 0 30px" }}>This page drifted downriver.</p>
        <TLink href="/" className="btn" data-magnetic>Back to the work</TLink>
      </div>
    </section>
  );
}
