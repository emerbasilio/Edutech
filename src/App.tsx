import { useState, useEffect } from "react";

// ─── ESTILOS GLOBALES ──────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --primary: #1a1a2e;
      --secondary: #16213e;
      --accent: #0f3460;
      --highlight: #e94560;
      --highlight2: #f5a623;
      --success: #4caf93;
      --text: #e8e8f0;
      --text-muted: #9a9ab0;
      --card: rgba(255,255,255,0.05);
      --card-border: rgba(255,255,255,0.1);
      --font-display: 'Syne', sans-serif;
      --font-body: 'Space Grotesk', sans-serif;
    }

    html, body, #root {
      height: 100%;
      font-family: var(--font-body);
      background: var(--primary);
      color: var(--text);
    }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--primary); }
    ::-webkit-scrollbar-thumb { background: var(--highlight); border-radius: 3px; }

    .fade-in {
      animation: fadeIn 0.4s ease forwards;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .pulse {
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
    .slide-in {
      animation: slideIn 0.3s ease forwards;
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to   { opacity: 1; transform: translateX(0); }
    }
  `}</style>
);

// ─── DATOS DE LA APP ───────────────────────────────────────────────────────────
const MODULES = [
  {
    id: "digital",
    icon: "💻",
    title: "Herramientas Digitales",
    desc: "Domina las herramientas esenciales del entorno digital moderno.",
    color: "#e94560",
    lessons: [
      { id: 1, title: "Introducción a Microsoft Office", duration: "15 min", content: "Las herramientas de ofimática son fundamentales en el mundo laboral. Microsoft Office incluye Word (procesador de texto), Excel (hojas de cálculo) y PowerPoint (presentaciones). Cada una tiene un propósito específico que facilita la productividad en entornos académicos y profesionales.", quiz: [{ q: "¿Qué herramienta se usa para crear presentaciones?", opts: ["Word", "PowerPoint", "Excel", "Outlook"], ans: 1 }, { q: "¿Cuál es el programa de hojas de cálculo de Microsoft?", opts: ["Access", "OneNote", "Excel", "Publisher"], ans: 2 }] },
      { id: 2, title: "Navegación y Búsqueda en Internet", duration: "12 min", content: "Internet es una red global de computadoras interconectadas. Los navegadores como Chrome, Firefox y Edge permiten acceder a sitios web. Para buscar información eficientemente, usa palabras clave específicas, comillas para frases exactas y filtra por fecha de publicación.", quiz: [{ q: "¿Qué es un navegador web?", opts: ["Un antivirus", "Software para acceder a sitios web", "Un correo electrónico", "Una red social"], ans: 1 }, { q: "¿Cuál operador en Google busca frases exactas?", opts: ["Asterisco *", "Paréntesis ()", "Comillas \"\"", "Guion -"], ans: 2 }] },
      { id: 3, title: "Seguridad Digital Básica", duration: "18 min", content: "La seguridad digital protege tu información personal en línea. Usa contraseñas fuertes (mínimo 8 caracteres, con letras, números y símbolos), no compartas datos personales en redes sociales públicas, y desconfía de correos o mensajes que soliciten información sensible (phishing).", quiz: [{ q: "¿Qué es el phishing?", opts: ["Un tipo de antivirus", "Intento de robar información haciéndose pasar por entidad confiable", "Una red social", "Un navegador seguro"], ans: 1 }, { q: "¿Cuántos caracteres mínimo debe tener una contraseña segura?", opts: ["4", "6", "8", "12"], ans: 2 }] },
    ]
  },
  {
    id: "logico",
    icon: "🧠",
    title: "Pensamiento Lógico",
    desc: "Desarrolla habilidades de razonamiento y resolución de problemas.",
    color: "#f5a623",
    lessons: [
      { id: 4, title: "Algoritmos y Diagramas de Flujo", duration: "20 min", content: "Un algoritmo es una secuencia de pasos ordenados para resolver un problema. Los diagramas de flujo representan visualmente estos pasos usando símbolos estándar: óvalos (inicio/fin), rectángulos (procesos), rombos (decisiones) y flechas (flujo de control).", quiz: [{ q: "¿Qué símbolo representa una decisión en un diagrama de flujo?", opts: ["Rectángulo", "Óvalo", "Rombo", "Círculo"], ans: 2 }, { q: "¿Qué es un algoritmo?", opts: ["Un lenguaje de programación", "Secuencia ordenada de pasos para resolver un problema", "Un tipo de hardware", "Una base de datos"], ans: 1 }] },
      { id: 5, title: "Lógica Booleana", duration: "15 min", content: "La lógica booleana trabaja con valores de verdadero (1) o falso (0). Los operadores básicos son: AND (ambas condiciones verdaderas), OR (al menos una verdadera) y NOT (niega el valor). Es la base de los circuitos electrónicos y la programación.", quiz: [{ q: "¿Qué resultado da: VERDADERO AND FALSO?", opts: ["VERDADERO", "FALSO", "ERROR", "NULO"], ans: 1 }, { q: "¿Qué resultado da: VERDADERO OR FALSO?", opts: ["FALSO", "ERROR", "VERDADERO", "NULO"], ans: 2 }] },
      { id: 6, title: "Resolución de Problemas", duration: "25 min", content: "El proceso de resolución de problemas sigue 4 etapas: 1) Comprensión del problema, 2) Diseño de la solución (algoritmo), 3) Implementación (código) y 4) Verificación (pruebas). Dividir un problema grande en subproblemas más pequeños (divide y vencerás) es una estrategia fundamental.", quiz: [{ q: "¿Cuál es la primera etapa en la resolución de problemas?", opts: ["Implementación", "Verificación", "Comprensión del problema", "Diseño"], ans: 2 }, { q: "¿Qué estrategia consiste en dividir un problema en partes más pequeñas?", opts: ["Fuerza bruta", "Divide y vencerás", "Recursión", "Iteración"], ans: 1 }] },
    ]
  },
  {
    id: "prog",
    icon: "⌨️",
    title: "Programación Básica",
    desc: "Da tus primeros pasos en el fascinante mundo del código.",
    color: "#4caf93",
    lessons: [
      { id: 7, title: "Introducción a la Programación", duration: "20 min", content: "La programación es el proceso de escribir instrucciones que una computadora puede ejecutar. Los lenguajes de programación más populares para principiantes son Python (sintaxis clara), JavaScript (para web) y Scratch (visual). Todo programa tiene: entrada, proceso y salida.", quiz: [{ q: "¿Cuál lenguaje de programación es recomendado para principiantes por su sintaxis clara?", opts: ["C++", "Assembly", "Python", "Java"], ans: 2 }, { q: "¿Cuáles son las partes básicas de un programa?", opts: ["Hardware, software, usuario", "Entrada, proceso, salida", "Datos, algoritmo, resultado", "Variables, funciones, clases"], ans: 1 }] },
      { id: 8, title: "Variables y Tipos de Datos", duration: "18 min", content: "Una variable es un espacio en memoria con un nombre que almacena un valor. Los tipos de datos básicos son: entero (int: números sin decimales), flotante (float: números con decimales), cadena (string: texto) y booleano (bool: verdadero/falso). Ejemplo en Python: nombre = 'Juan', edad = 16, promedio = 4.5", quiz: [{ q: "¿Qué tipo de dato almacena texto?", opts: ["int", "float", "bool", "string"], ans: 3 }, { q: "¿Qué es una variable en programación?", opts: ["Un error en el código", "Espacio en memoria con nombre que almacena un valor", "Un tipo de función", "Un archivo del sistema"], ans: 1 }] },
      { id: 9, title: "Estructuras de Control", duration: "22 min", content: "Las estructuras de control dirigen el flujo de un programa. Condicionales (if/else): ejecutan código según una condición. Bucles (for/while): repiten código un número de veces o mientras se cumpla una condición. Ejemplo: if edad >= 18: print('Mayor de edad') else: print('Menor de edad')", quiz: [{ q: "¿Qué estructura se usa para repetir código?", opts: ["if/else", "try/except", "for/while", "import/export"], ans: 2 }, { q: "¿Qué hace la instrucción if en programación?", opts: ["Repite código", "Ejecuta código según una condición", "Define una función", "Importa librerías"], ans: 1 }] },
    ]
  }
];

const INITIAL_PROGRESS = {
  digital: { completed: [], quizScores: {} },
  logico: { completed: [], quizScores: {} },
  prog: { completed: [], quizScores: {} },
};

// ─── COMPONENTES UI ────────────────────────────────────────────────────────────

const ProgressBar = ({ value, color = "var(--highlight)", height = 8 }) => (
  <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 99, height, overflow: "hidden" }}>
    <div style={{
      width: `${value}%`, height: "100%", background: color,
      borderRadius: 99, transition: "width 0.6s ease",
      boxShadow: `0 0 10px ${color}88`
    }} />
  </div>
);

const Badge = ({ children, color }) => (
  <span style={{
    background: `${color}22`, color, border: `1px solid ${color}44`,
    borderRadius: 99, padding: "2px 10px", fontSize: 12, fontWeight: 600
  }}>{children}</span>
);

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 16, padding: 24,
    cursor: onClick ? "pointer" : "default",
    transition: "all 0.25s ease",
    ...style
  }}
    onMouseEnter={e => { if (onClick) { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; } }}
    onMouseLeave={e => { if (onClick) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; } }}
  >{children}</div>
);

const Btn = ({ children, onClick, variant = "primary", style = {}, disabled }) => {
  const variants = {
    primary: { background: "var(--highlight)", color: "#fff", border: "none" },
    secondary: { background: "rgba(255,255,255,0.08)", color: "var(--text)", border: "1px solid rgba(255,255,255,0.15)" },
    success: { background: "var(--success)", color: "#fff", border: "none" },
    ghost: { background: "transparent", color: "var(--text-muted)", border: "1px solid rgba(255,255,255,0.1)" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...variants[variant], borderRadius: 10, padding: "10px 22px",
      fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14,
      cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
      transition: "all 0.2s ease", ...style
    }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.opacity = "0.85"; }}
      onMouseLeave={e => { if (!disabled) e.currentTarget.style.opacity = "1"; }}
    >{children}</button>
  );
};

// ─── PANTALLA: LOGIN / REGISTRO ────────────────────────────────────────────────
const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ nombre: "", email: "", password: "", grado: "10" });
  const [error, setError] = useState("");
  const [users, setUsers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("edu_users") || "[]"); } catch { return []; }
  });

  const handleLogin = () => {
    const user = users.find(u => u.email === form.email && u.password === form.password);
    if (!user) { setError("Correo o contraseña incorrectos."); return; }
    onLogin(user);
  };

  const handleRegister = () => {
    if (!form.nombre || !form.email || !form.password) { setError("Completa todos los campos."); return; }
    if (users.find(u => u.email === form.email)) { setError("Este correo ya está registrado."); return; }
    const newUser = { ...form, id: Date.now(), progress: INITIAL_PROGRESS, joinDate: new Date().toLocaleDateString("es-CO") };
    const updated = [...users, newUser];
    localStorage.setItem("edu_users", JSON.stringify(updated));
    setUsers(updated);
    onLogin(newUser);
  };

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError(""); };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 10, padding: "12px 16px", color: "var(--text)", fontSize: 14,
    fontFamily: "var(--font-body)", outline: "none"
  };

  return (
    <div className="fade-in" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at 30% 20%, #1a1a3e 0%, #0d0d1a 60%)",
      padding: 20
    }}>
      {/* Fondo decorativo */}
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(233,69,96,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -100, left: -100, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(76,175,147,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, letterSpacing: -1 }}>
            EduTech <span style={{ color: "var(--highlight)" }}>Sampués</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 6 }}>
            Plataforma Educativa Digital · Competencias Tecnológicas
          </p>
        </div>

        <Card>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: 4 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }} style={{
                flex: 1, padding: "8px 0", borderRadius: 8, border: "none",
                background: mode === m ? "var(--highlight)" : "transparent",
                color: mode === m ? "#fff" : "var(--text-muted)",
                fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, cursor: "pointer",
                transition: "all 0.2s"
              }}>
                {m === "login" ? "Iniciar Sesión" : "Registrarse"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "register" && (
              <>
                <div>
                  <label style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6, display: "block" }}>NOMBRE COMPLETO</label>
                  <input style={inputStyle} placeholder="Ej: Juan Pérez" value={form.nombre} onChange={e => set("nombre", e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6, display: "block" }}>GRADO</label>
                  <select style={{ ...inputStyle }} value={form.grado} onChange={e => set("grado", e.target.value)}>
                    <option value="10">Grado 10°</option>
                    <option value="11">Grado 11°</option>
                  </select>
                </div>
              </>
            )}
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6, display: "block" }}>CORREO ELECTRÓNICO</label>
              <input style={inputStyle} type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={e => set("email", e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6, display: "block" }}>CONTRASEÑA</label>
              <input style={inputStyle} type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} />
            </div>

            {error && (
              <div style={{ background: "rgba(233,69,96,0.15)", border: "1px solid rgba(233,69,96,0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#e94560" }}>
                ⚠️ {error}
              </div>
            )}

            <Btn onClick={mode === "login" ? handleLogin : handleRegister} style={{ width: "100%", padding: "14px 0", marginTop: 6, fontSize: 15 }}>
              {mode === "login" ? "Entrar a la Plataforma →" : "Crear mi Cuenta →"}
            </Btn>

            {mode === "login" && (
              <div style={{ textAlign: "center", marginTop: 4 }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>¿No tienes cuenta? </span>
                <button onClick={() => setMode("register")} style={{ background: "none", border: "none", color: "var(--highlight)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Regístrate gratis</button>
              </div>
            )}
          </div>
        </Card>

        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 12, marginTop: 20 }}>
          Municipio de Sampués, Sucre · UNAD 2026
        </p>
      </div>
    </div>
  );
};

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
const Sidebar = ({ active, setActive, user, onLogout, progress }) => {
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  const totalCompleted = MODULES.reduce((a, m) => a + (progress[m.id]?.completed?.length || 0), 0);
  const globalPct = Math.round((totalCompleted / totalLessons) * 100);

  const navItems = [
    { id: "dashboard", icon: "🏠", label: "Inicio" },
    { id: "digital", icon: "💻", label: "Herr. Digitales" },
    { id: "logico", icon: "🧠", label: "Pens. Lógico" },
    { id: "prog", icon: "⌨️", label: "Programación" },
    { id: "seguimiento", icon: "📊", label: "Mi Progreso" },
  ];

  return (
    <div style={{
      width: 240, minHeight: "100vh", background: "rgba(0,0,0,0.3)",
      borderRight: "1px solid rgba(255,255,255,0.06)",
      display: "flex", flexDirection: "column", padding: "24px 16px", flexShrink: 0
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 32, paddingLeft: 8 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800 }}>
          🎓 EduTech <span style={{ color: "var(--highlight)" }}>S.</span>
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Sampués · UNAD</div>
      </div>

      {/* Usuario */}
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: "12px 14px", marginBottom: 28 }}>
        <div style={{ fontSize: 22, marginBottom: 6 }}>👨‍🎓</div>
        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.nombre}</div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>Grado {user.grado}° · {user.joinDate}</div>
        <ProgressBar value={globalPct} />
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{globalPct}% completado</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
            borderRadius: 10, border: "none", cursor: "pointer", textAlign: "left",
            background: active === item.id ? "rgba(233,69,96,0.2)" : "transparent",
            color: active === item.id ? "var(--highlight)" : "var(--text-muted)",
            fontFamily: "var(--font-body)", fontWeight: active === item.id ? 600 : 400,
            fontSize: 14, transition: "all 0.2s",
            borderLeft: active === item.id ? "3px solid var(--highlight)" : "3px solid transparent"
          }}
            onMouseEnter={e => { if (active !== item.id) e.currentTarget.style.color = "var(--text)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={e => { if (active !== item.id) { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; } }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <button onClick={onLogout} style={{
        display: "flex", alignItems: "center", gap: 8, padding: "10px 12px",
        borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer",
        background: "transparent", color: "var(--text-muted)", fontFamily: "var(--font-body)",
        fontSize: 13, marginTop: 16, transition: "all 0.2s"
      }}>
        🚪 Cerrar Sesión
      </button>
    </div>
  );
};

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
const Dashboard = ({ user, progress, setActive }) => {
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  const totalCompleted = MODULES.reduce((a, m) => a + (progress[m.id]?.completed?.length || 0), 0);
  const globalPct = Math.round((totalCompleted / totalLessons) * 100);

  const allScores = MODULES.flatMap(m => Object.values(progress[m.id]?.quizScores || {}));
  const avgScore = allScores.length ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;

  return (
    <div className="fade-in" style={{ padding: "32px 40px", maxWidth: 1100 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, marginBottom: 6 }}>
          ¡Hola, {user.nombre.split(" ")[0]}! 👋
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 15 }}>
          Continúa fortaleciendo tus competencias tecnológicas hoy.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 36 }}>
        {[
          { label: "Lecciones Completadas", value: `${totalCompleted}/${totalLessons}`, icon: "✅", color: "var(--success)" },
          { label: "Progreso Global", value: `${globalPct}%`, icon: "📈", color: "var(--highlight)" },
          { label: "Promedio en Quizzes", value: allScores.length ? `${avgScore}%` : "N/A", icon: "🏆", color: "var(--highlight2)" },
          { label: "Módulos Activos", value: "3", icon: "📚", color: "#a78bfa" },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "var(--font-display)", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Módulos */}
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Módulos de Aprendizaje</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 36 }}>
        {MODULES.map(mod => {
          const completed = progress[mod.id]?.completed?.length || 0;
          const pct = Math.round((completed / mod.lessons.length) * 100);
          return (
            <Card key={mod.id} onClick={() => setActive(mod.id)} style={{ cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${mod.color}22`, border: `1px solid ${mod.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24
                }}>{mod.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{mod.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{mod.lessons.length} lecciones</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16, lineHeight: 1.5 }}>{mod.desc}</p>
              <ProgressBar value={pct} color={mod.color} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{completed}/{mod.lessons.length} completadas</span>
                <Badge color={mod.color}>{pct === 100 ? "✓ Completo" : pct > 0 ? "En progreso" : "Por iniciar"}</Badge>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Progreso global */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>Progreso General del Curso</h3>
          <span style={{ fontSize: 24, fontWeight: 800, color: "var(--highlight)" }}>{globalPct}%</span>
        </div>
        <ProgressBar value={globalPct} height={12} />
        <div style={{ display: "flex", gap: 24, marginTop: 16 }}>
          {MODULES.map(mod => {
            const pct = Math.round(((progress[mod.id]?.completed?.length || 0) / mod.lessons.length) * 100);
            return (
              <div key={mod.id} style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>{mod.icon} {mod.title.split(" ")[0]}</div>
                <ProgressBar value={pct} color={mod.color} height={5} />
                <div style={{ fontSize: 11, color: mod.color, marginTop: 3 }}>{pct}%</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

// ─── LECCIÓN VIEWER ────────────────────────────────────────────────────────────
const LessonViewer = ({ lesson, mod, onComplete, isCompleted, savedScore }) => {
  const [phase, setPhase] = useState("content"); // content | quiz | result
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(0);

  const handleSubmitQuiz = () => {
    let correct = 0;
    lesson.quiz.forEach((q, i) => { if (selected[i] === q.ans) correct++; });
    const pct = Math.round((correct / lesson.quiz.length) * 100);
    setScore(pct);
    setPhase("result");
    onComplete(lesson.id, pct);
  };

  return (
    <div className="fade-in" style={{ maxWidth: 760 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: `${mod.color}22`, border: `1px solid ${mod.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
        }}>{mod.icon}</div>
        <div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{mod.title}</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{lesson.title}</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <Badge color={mod.color}>⏱ {lesson.duration}</Badge>
          {isCompleted && <Badge color="var(--success)">✓ Completado</Badge>}
        </div>
      </div>

      {phase === "content" && (
        <Card style={{ marginBottom: 20 }}>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16, color: mod.color }}>📖 Contenido</h3>
          <p style={{ lineHeight: 1.9, fontSize: 15, color: "var(--text)", whiteSpace: "pre-line" }}>
            {lesson.content}
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
            <Btn onClick={() => setPhase("quiz")} style={{ background: mod.color }}>
              Ir al Quiz →
            </Btn>
            {isCompleted && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--success)", fontSize: 13 }}>
                🏆 Mejor puntaje: {savedScore}%
              </div>
            )}
          </div>
        </Card>
      )}

      {phase === "quiz" && (
        <div>
          <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>🧩 Quiz de Evaluación</h3>
            <Badge color={mod.color}>{lesson.quiz.length} preguntas</Badge>
          </div>
          {lesson.quiz.map((q, qi) => (
            <Card key={qi} style={{ marginBottom: 16 }}>
              <p style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>
                {qi + 1}. {q.q}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {q.opts.map((opt, oi) => (
                  <button key={oi} onClick={() => setSelected(s => ({ ...s, [qi]: oi }))} style={{
                    textAlign: "left", padding: "10px 16px", borderRadius: 10, cursor: "pointer",
                    border: selected[qi] === oi ? `2px solid ${mod.color}` : "2px solid rgba(255,255,255,0.08)",
                    background: selected[qi] === oi ? `${mod.color}22` : "rgba(255,255,255,0.03)",
                    color: selected[qi] === oi ? mod.color : "var(--text)",
                    fontFamily: "var(--font-body)", fontSize: 14, fontWeight: selected[qi] === oi ? 600 : 400,
                    transition: "all 0.2s"
                  }}>
                    {String.fromCharCode(65 + oi)}) {opt}
                  </button>
                ))}
              </div>
            </Card>
          ))}
          <div style={{ display: "flex", gap: 12 }}>
            <Btn onClick={() => setPhase("content")} variant="secondary">← Volver al Contenido</Btn>
            <Btn onClick={handleSubmitQuiz}
              disabled={Object.keys(selected).length < lesson.quiz.length}
              style={{ background: mod.color }}>
              Enviar Respuestas ✓
            </Btn>
          </div>
        </div>
      )}

      {phase === "result" && (
        <Card style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>
            {score >= 80 ? "🎉" : score >= 50 ? "👍" : "💪"}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 800, color: score >= 80 ? "var(--success)" : score >= 50 ? "var(--highlight2)" : "var(--highlight)" }}>
            {score}%
          </div>
          <p style={{ fontSize: 18, marginBottom: 8, fontWeight: 600 }}>
            {score >= 80 ? "¡Excelente trabajo!" : score >= 50 ? "¡Buen intento!" : "¡Sigue practicando!"}
          </p>
          <p style={{ color: "var(--text-muted)", marginBottom: 28, fontSize: 14 }}>
            Respondiste {lesson.quiz.filter((q, i) => selected[i] === q.ans).length} de {lesson.quiz.length} preguntas correctamente.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Btn onClick={() => { setPhase("content"); setSelected({}); }} variant="secondary">Revisar Contenido</Btn>
            <Btn onClick={() => { setPhase("quiz"); setSelected({}); }} style={{ background: mod.color }}>Intentar de Nuevo</Btn>
          </div>
        </Card>
      )}
    </div>
  );
};

// ─── MÓDULO VIEW ───────────────────────────────────────────────────────────────
const ModuleView = ({ modId, progress, onUpdateProgress }) => {
  const mod = MODULES.find(m => m.id === modId);
  const [activeLesson, setActiveLesson] = useState(null);

  const handleComplete = (lessonId, score) => {
    const modProg = progress[modId] || { completed: [], quizScores: {} };
    const newCompleted = modProg.completed.includes(lessonId) ? modProg.completed : [...modProg.completed, lessonId];
    const prevScore = modProg.quizScores[lessonId] || 0;
    onUpdateProgress(modId, {
      completed: newCompleted,
      quizScores: { ...modProg.quizScores, [lessonId]: Math.max(score, prevScore) }
    });
  };

  if (!mod) return null;
  const modProg = progress[modId] || { completed: [], quizScores: {} };
  const pct = Math.round((modProg.completed.length / mod.lessons.length) * 100);

  return (
    <div className="fade-in" style={{ padding: "32px 40px", maxWidth: 1100 }}>
      {/* Header del módulo */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 32 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 18,
          background: `${mod.color}22`, border: `2px solid ${mod.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0
        }}>{mod.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, marginBottom: 4 }}>{mod.title}</div>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 14 }}>{mod.desc}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ProgressBar value={pct} color={mod.color} />
            <span style={{ fontSize: 13, color: mod.color, fontWeight: 700, whiteSpace: "nowrap" }}>{pct}%</span>
          </div>
        </div>
        {activeLesson && (
          <Btn onClick={() => setActiveLesson(null)} variant="ghost">← Lista de lecciones</Btn>
        )}
      </div>

      {/* Lista de lecciones o Lección activa */}
      {!activeLesson ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, marginBottom: 8 }}>
            Lecciones del Módulo
          </h3>
          {mod.lessons.map((lesson, idx) => {
            const done = modProg.completed.includes(lesson.id);
            const score = modProg.quizScores[lesson.id];
            return (
              <Card key={lesson.id} onClick={() => setActiveLesson(lesson)} style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: done ? `${mod.color}33` : "rgba(255,255,255,0.06)",
                    border: `2px solid ${done ? mod.color : "rgba(255,255,255,0.1)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, fontWeight: 800, color: done ? mod.color : "var(--text-muted)"
                  }}>
                    {done ? "✓" : idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 3 }}>{lesson.title}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>⏱ {lesson.duration} · {lesson.quiz.length} preguntas</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {done && score !== undefined && (
                      <Badge color={score >= 80 ? "var(--success)" : "var(--highlight2)"}>{score}%</Badge>
                    )}
                    <Badge color={done ? mod.color : "var(--text-muted)"}>{done ? "Completado" : "Pendiente"}</Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <LessonViewer
          lesson={activeLesson}
          mod={mod}
          onComplete={handleComplete}
          isCompleted={modProg.completed.includes(activeLesson.id)}
          savedScore={modProg.quizScores[activeLesson.id]}
        />
      )}
    </div>
  );
};

// ─── SEGUIMIENTO / PROGRESO ────────────────────────────────────────────────────
const SeguimientoView = ({ progress, user }) => {
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  const totalCompleted = MODULES.reduce((a, m) => a + (progress[m.id]?.completed?.length || 0), 0);
  const allScores = MODULES.flatMap(m => Object.values(progress[m.id]?.quizScores || {}));
  const avgScore = allScores.length ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;
  const globalPct = Math.round((totalCompleted / totalLessons) * 100);

  const nivel = globalPct >= 80 ? { label: "Avanzado", color: "var(--success)", icon: "🏅" }
    : globalPct >= 40 ? { label: "Intermedio", color: "var(--highlight2)", icon: "📈" }
      : { label: "Principiante", color: "var(--highlight)", icon: "🌱" };

  return (
    <div className="fade-in" style={{ padding: "32px 40px", maxWidth: 1100 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, marginBottom: 6 }}>
        📊 Mi Progreso
      </h2>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 32 }}>
        Seguimiento detallado de tu desempeño académico
      </p>

      {/* Resumen general */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Nivel Actual", value: nivel.label, icon: nivel.icon, color: nivel.color },
          { label: "Lecciones Completadas", value: `${totalCompleted} / ${totalLessons}`, icon: "📚", color: "var(--highlight)" },
          { label: "Promedio General", value: allScores.length ? `${avgScore}%` : "Sin datos", icon: "🎯", color: "var(--highlight2)" },
          { label: "Progreso Global", value: `${globalPct}%`, icon: "📈", color: "var(--success)" },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Detalle por módulo */}
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
        Detalle por Módulo
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {MODULES.map(mod => {
          const modProg = progress[mod.id] || { completed: [], quizScores: {} };
          const pct = Math.round((modProg.completed.length / mod.lessons.length) * 100);
          const scores = Object.values(modProg.quizScores);
          const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

          return (
            <Card key={mod.id}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: `${mod.color}22`, border: `1px solid ${mod.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26
                }}>{mod.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{mod.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {modProg.completed.length} de {mod.lessons.length} lecciones completadas
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: mod.color }}>{pct}%</div>
                  {avg !== null && <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Prom. quiz: {avg}%</div>}
                </div>
              </div>
              <ProgressBar value={pct} color={mod.color} height={10} />

              {/* Lecciones detalle */}
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                {mod.lessons.map(lesson => {
                  const done = modProg.completed.includes(lesson.id);
                  const sc = modProg.quizScores[lesson.id];
                  return (
                    <div key={lesson.id} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "8px 12px", borderRadius: 8,
                      background: done ? `${mod.color}11` : "rgba(255,255,255,0.02)"
                    }}>
                      <span style={{ fontSize: 16 }}>{done ? "✅" : "⬜"}</span>
                      <span style={{ flex: 1, fontSize: 13, color: done ? "var(--text)" : "var(--text-muted)" }}>
                        {lesson.title}
                      </span>
                      {done && sc !== undefined && (
                        <Badge color={sc >= 80 ? "var(--success)" : sc >= 50 ? "var(--highlight2)" : "var(--highlight)"}>
                          {sc}%
                        </Badge>
                      )}
                      {!done && <Badge color="var(--text-muted)">Pendiente</Badge>}
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Info estudiante */}
      <Card style={{ marginTop: 24 }}>
        <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>👤 Información del Estudiante</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            ["Nombre", user.nombre],
            ["Correo", user.email],
            ["Grado", `${user.grado}°`],
            ["Fecha de ingreso", user.joinDate],
            ["Institución", "I.E. Sampués, Sucre"],
            ["Estado", globalPct === 100 ? "✅ Curso completado" : "🔄 En progreso"],
          ].map(([k, v]) => (
            <div key={k} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px 14px" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>{k}</div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ─── APP PRINCIPAL ─────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("edu_session") || "null"); } catch { return null; }
  });
  const [active, setActive] = useState("dashboard");
  const [progress, setProgress] = useState(() => user?.progress || INITIAL_PROGRESS);

  useEffect(() => {
    if (user) sessionStorage.setItem("edu_session", JSON.stringify({ ...user, progress }));
  }, [user, progress]);

  const handleLogin = (u) => {
    setUser(u);
    setProgress(u.progress || INITIAL_PROGRESS);
    setActive("dashboard");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("edu_session");
    setUser(null);
    setActive("dashboard");
  };

  const handleUpdateProgress = (modId, modProg) => {
    const newProgress = { ...progress, [modId]: modProg };
    setProgress(newProgress);
    // Actualizar en localStorage
    try {
      const users = JSON.parse(localStorage.getItem("edu_users") || "[]");
      const updated = users.map(u => u.email === user.email ? { ...u, progress: newProgress } : u);
      localStorage.setItem("edu_users", JSON.stringify(updated));
    } catch { }
  };

  if (!user) return (<><GlobalStyle /><AuthScreen onLogin={handleLogin} /></>);

  return (
    <>
      <GlobalStyle />
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar active={active} setActive={setActive} user={user} onLogout={handleLogout} progress={progress} />
        <main style={{ flex: 1, overflowY: "auto", background: "radial-gradient(ellipse at 70% 10%, #1a1a3e 0%, #0d0d1a 70%)" }}>
          {active === "dashboard" && <Dashboard user={user} progress={progress} setActive={setActive} />}
          {["digital", "logico", "prog"].includes(active) && (
            <ModuleView modId={active} progress={progress} onUpdateProgress={handleUpdateProgress} />
          )}
          {active === "seguimiento" && <SeguimientoView progress={progress} user={user} />}
        </main>
      </div>
    </>
  );
}