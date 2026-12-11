const homelander = new URL('../../images/homelander.webp', import.meta.url).href;

const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: Math.random() * 100,
    color: i % 2 === 0 ? '#ff536b' : '#75b4ff',
    duration: Math.random() * 8 + 5,
    delay: -Math.random() * 10
}));

export function Background() {
    return (
        <>
            <div id="particles" aria-hidden="true">
                {particles.map((particle) => (
                    <span
                        key={particle.id}
                        className="particle"
                        style={{
                            left: `${particle.left}%`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            backgroundColor: particle.color,
                            boxShadow: `0 0 10px ${particle.color}`,
                            animationDuration: `${particle.duration}s`,
                            animationDelay: `${particle.delay}s`
                        }}
                    />
                ))}
            </div>

            <img src={homelander} className="homelander-bg" alt="" aria-hidden="true" />
        </>
    );
}
