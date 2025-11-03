import HeroForm from "./HeroForm";
import HeroText from "./HeroText";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center bg-[url('/images/coastal-hero.jpg')] bg-cover bg-center bg-no-repeat">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 w-full max-w-4xl px-4">
        <HeroText />
        <HeroForm />
      </div>
    </div>
  );
}
