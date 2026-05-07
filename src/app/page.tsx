/**
 * Landing pública. La pantalla de Dashboard vive en /(authenticated)/dashboard
 * (se creará en el Sprint 2).
 */

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-4">
        <h1 className="text-4xl font-bold">Learning IA</h1>
        <p className="text-lg opacity-80">
          Plataforma Adaptativa de Aprendizaje Técnico — del diálogo socrático
          al ecosistema orgánico de conocimiento.
        </p>
        <p className="text-sm opacity-60">
          Sprint 0 · scaffolding inicial · v0.1.0
        </p>
      </div>
    </main>
  );
}
