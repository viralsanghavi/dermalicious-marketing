import { useRef } from "react";
import { Button } from "../components/ui/button";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Contact() {
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollReveal(contentRef);

  return (
    <div className="container mx-auto px-6 py-16 max-w-2xl text-center">
      <h1 className="font-alegreya text-5xl font-bold mb-6">Contact Us</h1>
      <p className="text-ink-soft mb-12 text-lg">
        We would love to hear from you. Whether you have questions about our treatments or are ready to begin your journey with us, reach out today.
      </p>

      <div ref={contentRef} className="bg-white p-8 shadow-sm opacity-0 translate-y-7">
        <h2 className="font-alegreya text-2xl text-taupe-dark mb-4">Book an Appointment</h2>
        <p className="text-ink-soft mb-8">
          Booking method TBD. Please call or email us in the meantime.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" className="border-taupe text-taupe hover:bg-taupe-light rounded-none">
            Call Us
          </Button>
          <Button className="bg-taupe hover:bg-taupe-dark text-white rounded-none">
            Email Us
          </Button>
        </div>
      </div>
    </div>
  );
}
