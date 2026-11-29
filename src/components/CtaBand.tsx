import { Button } from "./Button";
import { ContactButton } from "./ContactButton";

export function CtaBand({
  title = "Vamos encontrar a solução certa para você?",
  text = "Conte o que você precisa. A Innovai indica o produto ideal ou avalia uma solução sob medida.",
  origin = "cta_final",
}: { title?: string; text?: string; origin?: string }) {
  return (
    <section className="container-x py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-lime/25 bg-gradient-to-br from-[#141a07] via-ink-2 to-ink px-6 py-12 sm:px-12 sm:py-16">
        <div className="streak absolute -right-24 -top-20 h-80 w-[640px] opacity-70" aria-hidden />
        <div className="relative max-w-2xl">
          <h2 className="text-balance text-[1.7rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-mute sm:text-lg">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/solucoes" size="lg" trackLabel={`${origin}_solucoes`}>Conheça nossas soluções</Button>
            <ContactButton label="Fale com a Innovai" message="Olá, Innovai! Vim pelo site e gostaria de conversar." origin={origin} className="h-13! px-7!" />
          </div>
        </div>
      </div>
    </section>
  );
}
