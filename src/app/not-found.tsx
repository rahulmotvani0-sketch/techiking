import { ArrowLeft } from "lucide-react";
import { MagneticButton } from "@/components/motion";

export default function NotFound() {
  return <section className="hud-grid relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-32 text-center"><div className="ember-glow absolute inset-0" /><div className="relative"><p className="font-mono text-xs tracking-[0.3em] text-ember-soft">ERROR.404 // ROUTE.NOT.FOUND</p><h1 className="mt-6 font-display text-7xl font-black uppercase text-hi md:text-9xl">Lost in the <span className="text-ember">cloud</span></h1><p className="mx-auto mt-6 max-w-md text-body">This route does not exist or may have moved. Return to the operational home page and continue from there.</p><div className="mt-8"><MagneticButton href="/" size="lg"><ArrowLeft size={16} />Back to home</MagneticButton></div></div></section>;
}
