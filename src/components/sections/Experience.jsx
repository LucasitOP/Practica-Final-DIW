import RetroDecorations from '../../components/RetroDecorations';

export default function Experience() {
    const timeline = [
        {
            date: 'Marzo 2026 - Actualmente',
            title: 'Programador-Investigador · UAH',
            description: 'Desarrollo y mantenimiento de aplicaciones web end-to-end con Java 17, Spring Boot, MariaDB, Maven, Tomcat y React. Diseño y ejecución de pruebas, depuración, optimización backend y despliegue en servidor.',
        },
        {
            date: '2026',
            title: 'CFGS Desarrollo de Aplicaciones Web',
            description: 'IES Isidra de Guzmán · Formación especializada en frontend, backend, bases de datos, control de versiones y despliegue de aplicaciones.',
        },
        {
            date: '2027',
            title: 'INFP01 · Big Data',
            description: 'IES Clara del Rey · Formación prevista en procesamiento de datos, analítica, Hadoop, Spark y bases de datos no relacionales.',
        },
        {
            date: '2022',
            title: 'Bachillerato de Ciencias',
            description: 'IES Grande Covián · Base científica e tecnológica orientada a la resolución de problemas y el razonamiento analítico.',
        },
        {
            date: '2017 - 2019',
            title: 'Servidor privado Nostale · Proyecto personal',
            description: 'Gestión de bases de datos con Navicat, scripting, administración de servidores y trabajo colaborativo en equipo.',
        },
    ];

    return (
        <section id="experiencia" className="group retro-section retro-bg-void text-violet-50">
            <div className="container-custom">
                <RetroDecorations variant="squares" />
                <h2 className="section-title retro-title">Trayectoria Académica</h2>

                <div className="retro-timeline">
                    {timeline.map((item) => (
                        <article key={item.title} className="retro-timeline-item">
                            <div className="retro-timeline-marker" />
                            <div className="retro-card">
                                <div className="text-emerald-200 uppercase tracking-[0.2em] text-xs mb-2">{item.date}</div>
                                <h3 className="text-2xl font-bold mb-3 text-violet-50">{item.title}</h3>
                                <p className="text-violet-100/80 leading-relaxed">{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}