import React from 'react';
import { Link } from "../lib/router";
import { Scramble } from "../components/motion";
import { ArrowIcon } from "../components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1440px] flex-col justify-center px-5 pt-24 sm:px-10">
      <p className="font-mono text-[12px] tracking-[0.18em] text-acc">
        <Scramble text="> 404 / ROUTE NOT FOUND" startOn="mount" duration={600} />
      </p>
      <h1 className="disp mt-6 text-[clamp(3rem,9vw,6.5rem)] text-ink">
        <Scramble text="DEAD END." startOn="mount" duration={750} delay={200} />
      </h1>
      <p className="mt-6 max-w-md text-lg text-mut">
        The route you requested does not resolve. Nothing was broken on purpose — it simply
        isn't here.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className="btn btn-solid" data-cursor="OPEN">
          RETURN HOME <ArrowIcon />
        </Link>
        <Link to="/products" className="btn" data-cursor="OPEN">
          PRODUCTS
        </Link>
      </div>
      <p className="lbl-xs mt-14 text-faint">REF: AXN—26 / UNRESOLVED ROUTE</p>
    </div>
  );
}
