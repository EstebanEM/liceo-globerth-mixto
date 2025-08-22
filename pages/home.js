export default function HomePage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <header className="bg-blue-800 text-white">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">Colegio XYZ</h1>
                    <nav className="space-x-4 text-sm">
                        <a href="/home" className="hover:underline">Inicio</a>
                        <a href="#oferta" className="hover:underline">Oferta Académica</a>
                        <a href="#noticias" className="hover:underline">Noticias</a>
                        <a href="#contacto" className="hover:underline">Contacto</a>
                    </nav>
                </div>
            </header>
            <section className="max-w-5xl mx-auto px-4 py-16 text-center">
                <h2 className="text-4xl font-bold mb-4">Bienvenidos al Colegio XYZ</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                Formación integral, valores y excelencia académica. Conoce nuestra
                propuesta educativa y las actividades que inspiran a nuestros estudiantes.
                </p>
                <a
                href="#contacto"
                className="inline-block mt-8 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                Conoce Admisiones
                </a>
            </section>

            <section id="oferta" className="bg-white border-t">
                <div className="max-w-5xl mx-auto px-4 py-12 grid gap-6 sm:grid-cols-2">
                <div className="p-6 rounded-2xl border">
                    <h3 className="text-xl font-semibold mb-2">Primaria</h3>
                    <p className="text-gray-600">Bases sólidas en lectura, escritura y pensamiento lógico.</p>
                </div>
                <div className="p-6 rounded-2xl border">
                    <h3 className="text-xl font-semibold mb-2">Bachillerato</h3>
                    <p className="text-gray-600">Énfasis en ciencias, humanidades y tecnología.</p>
                </div>
                </div>
            </section>

            <footer id="contacto" className="border-t mt-16">
                <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-gray-500">
                © {new Date().getFullYear()} Colegio XYZ — Bogotá, Colombia ·
                Tel: (601) 000 00 00 · contacto@colegioxyz.edu.co
                </div>
            </footer>
        </main>
    );
}