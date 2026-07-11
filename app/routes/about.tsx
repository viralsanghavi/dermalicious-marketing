import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function About() {
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollReveal(contentRef);

  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">
      <h1 className="font-alegreya text-5xl font-bold mb-8 text-center">About Bindiya</h1>
      <div ref={contentRef} className="bg-white p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-start opacity-0 translate-y-7">
        <div className="w-full md:w-1/3 aspect-square bg-taupe-light flex items-center justify-center text-taupe-dark italic">
          [Photo Placeholder]
        </div>
        <div className="w-full md:w-2/3">
          <p className="text-ink-soft mb-4 leading-relaxed">
            With over a decade of experience in aesthetic medicine, Bindiya brings a wealth of knowledge and a gentle touch to Dermalicious. Her philosophy centers around enhancing natural beauty rather than altering it.
          </p>
          <p className="text-ink-soft leading-relaxed">
            She believes in customized treatment plans tailored to each individual's unique needs and goals, utilizing the latest advancements in skincare and holistic recovery.
          </p>
        </div>
      </div>
    </div>
  );
}
