const AboutSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border bg-card/40">
      <div className="container mx-auto px-6 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div
          className="md:col-span-3 aspect-square max-w-[220px] rounded-lg border border-dashed border-border flex items-center justify-center text-center text-sm text-muted-foreground p-4"
          role="img"
          aria-label="Espaço reservado para a foto"
        >
          [CONFIRMAR: foto]
        </div>
        <div className="md:col-span-9">
          <h2 className="title-rule text-3xl md:text-4xl mb-4">Quem vai cuidar do seu projeto</h2>
          <p className="text-lg mb-1">[CONFIRMAR: nome] · [CONFIRMAR: função]</p>
          <p className="text-muted-foreground mb-4">Aracaju/SE</p>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
            [CONFIRMAR: texto, uma ou duas frases sobre quem atende o cliente e como o projeto é acompanhado]
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
