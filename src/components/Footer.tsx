export default function Footer() {
  return (
    <footer className="bg-warm-900 text-white/40 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div>
          <span className="text-white/70 font-medium">Claris Casa & Clube</span>
          <span className="mx-2">•</span>
          <span>CH Barra Incorporações</span>
        </div>
        <div className="flex items-center gap-6">
          <span>Parque das Rosas, Barra da Tijuca — RJ</span>
        </div>
        <div>
          <span>
            © {new Date().getFullYear()} Todos os direitos reservados.
          </span>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-white/10 text-center">
        <p className="text-[10px] text-white/25 leading-relaxed max-w-3xl mx-auto">
          As imagens são meramente ilustrativas. O memorial descritivo do empreendimento está disponível
          para consulta no estande de vendas. Registro de incorporação conforme legislação vigente.
        </p>
      </div>
    </footer>
  );
}
