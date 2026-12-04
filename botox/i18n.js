/* Textos de la app en 4 idiomas. Para cambiar un texto, edítalo aquí. */
window.I18N = {
en: {
  langName: "English",
  appTitle: "Botox & Fillers",
  appSub: "Patient guide",
  nav: { home: "Home", botox: "Botox", fillers: "Fillers", gallery: "Results", care: "Aftercare" },
  install: { btn: "Install app", iosTitle: "Install on iPhone", ios: "Tap the Share button, then “Add to Home Screen”.", android: "Open the browser menu (⋮) and tap “Install app” or “Add to Home screen”.", close: "Got it" },
  home: {
    kicker: "Aesthetic medicine",
    title: "Refreshed, natural, still you.",
    lead: "Everything you need to know before and after your botulinum toxin or dermal filler treatment, in one place.",
    cards: [
      { tab: "botox", t: "Botox", d: "Softens expression lines on the forehead, between the brows and around the eyes." },
      { tab: "fillers", t: "Dermal fillers", d: "Restore volume and contour in lips, cheeks, chin and jawline." },
      { tab: "gallery", t: "Before & after", d: "See how results typically look and how they develop over time." },
      { tab: "care", t: "My aftercare", d: "Day-by-day guidance after your treatment, with a personal tracker." }
    ],
    compareTitle: "Botox or filler?",
    compareRows: [
      ["", "Botox", "Filler"],
      ["What it does", "Relaxes muscles", "Adds volume"],
      ["Best for", "Dynamic lines", "Lost volume, contour"],
      ["Visible results", "3–14 days", "Immediately"],
      ["Lasts", "3–4 months", "6–18 months"],
      ["Downtime", "Minimal", "1–3 days of swelling"]
    ]
  },
  botox: {
    kicker: "Botulinum toxin",
    title: "Botox",
    lead: "A purified protein injected in tiny amounts into specific facial muscles. It temporarily relaxes them, so the skin above smooths out. Lines caused by expression soften, while your face keeps moving naturally.",
    facts: [["15–30 min", "Treatment"], ["3–14 days", "Full effect"], ["3–4 months", "Duration"], ["Minimal", "Downtime"]],
    areasTitle: "Common treatment areas",
    areas: [
      ["Frown lines", "The vertical “11” lines between the brows."],
      ["Forehead lines", "Horizontal lines when you raise your brows."],
      ["Crow’s feet", "Fine lines at the outer corners of the eyes."],
      ["Brow lift", "A subtle lift of the tail of the eyebrow."],
      ["Bruxism / jaw", "Relaxes the masseter muscle; slims the jawline."],
      ["Excessive sweating", "Underarms, palms — a medical indication."]
    ],
    stepsTitle: "How your appointment works",
    steps: ["Consultation: your goals, medical history and medication are reviewed.", "Photos are taken and the face is cleansed.", "Very fine injections are placed in each area (a quick pinch).", "You can return to most daily activities straight away."],
    beforeTitle: "Before your treatment",
    before: ["Avoid alcohol for 24 hours before.", "If your doctor agrees, avoid aspirin, ibuprofen, fish oil and vitamin E for 3–5 days (less bruising).", "Come with clean skin, without make-up if possible.", "Tell us if you are pregnant, breastfeeding, unwell or have an important event within 2 weeks."],
    afterTitle: "After your treatment",
    after: ["Stay upright for 4 hours — do not lie down.", "Do not rub, massage or press the treated areas.", "No exercise, sauna, steam or hot yoga for 24 hours.", "Avoid alcohol for 24 hours.", "Gently use the treated muscles (frown, raise brows) in the first hour if advised.", "Make-up can be applied after 4–6 hours.", "Wait 2 weeks before judging the result; a review appointment is usually at day 14."],
    sideTitle: "Possible side effects",
    side: ["Small red bumps or mild bruising at injection points (hours to a few days).", "Mild headache on the first day.", "Rare: temporary drooping of the eyelid or brow — contact the clinic."],
    avoidTitle: "Not suitable if",
    avoid: ["Pregnant or breastfeeding.", "Neuromuscular disease (e.g. myasthenia gravis).", "Infection or active skin problem in the area.", "Allergy to any component of the product."]
  },
  fillers: {
    kicker: "Hyaluronic acid",
    title: "Dermal fillers",
    lead: "Most modern fillers are made of hyaluronic acid, a substance naturally present in your skin. Injected as a smooth gel, it restores lost volume, defines contours and hydrates — and it can be dissolved if needed.",
    facts: [["30–60 min", "Treatment"], ["Immediate", "Result"], ["6–18 months", "Duration"], ["1–3 days", "Swelling"]],
    areasTitle: "Treatment areas",
    areas: [
      ["Lips", "Hydration, definition or gentle volume."],
      ["Cheeks", "Lift and restore mid-face volume."],
      ["Nasolabial folds", "Soften the lines from nose to mouth."],
      ["Chin & jawline", "Profile balance and definition."],
      ["Tear trough", "Reduce hollowness under the eyes."],
      ["Skin boosters", "Fine hyaluronic acid for glow and hydration."]
    ],
    durTitle: "How long it lasts",
    dur: [["Lips", 8], ["Tear trough", 12], ["Nasolabial", 12], ["Cheeks", 15], ["Chin / jaw", 18]],
    durUnit: "months (approx.)",
    afterTitle: "Aftercare",
    after: ["Swelling and tenderness are normal for 1–3 days; lips may swell more.", "Cold compresses (wrapped in cloth) 10 minutes at a time.", "No make-up on the area for 12 hours.", "No exercise, sauna, alcohol or very hot drinks for 24–48 hours.", "Avoid pressure on the area and sleep on your back for 2 nights.", "No dental treatment, facials or flights for 2 weeks if possible.", "Small lumps usually settle; only massage if your practitioner tells you to."],
    urgentTitle: "Seek help immediately if",
    urgent: ["The skin turns white, grey, blue or mottled.", "Severe or increasing pain that is out of proportion.", "Any change in vision.", "Spreading redness, heat or fever (possible infection)."],
    urgentNote: "Call your clinic straight away, at any time. If you cannot reach them, go to emergency services."
  },
  gallery: {
    kicker: "Results",
    title: "Before & after",
    lead: "Drag the handle to compare. Results vary from person to person.",
    illus: "Illustration for guidance — not a real patient.",
    before: "Before",
    after: "After",
    cases: [
      { k: "forehead", t: "Forehead lines", s: "Botox · result at 14 days" },
      { k: "eyes", t: "Crow’s feet", s: "Botox · result at 14 days" },
      { k: "lips", t: "Lip hydration", s: "Hyaluronic acid · 1 ml" }
    ],
    photosTitle: "In the clinic",
    timelineTitle: "How botox results develop",
    timeline: [["Day 0", "Small bumps that fade within an hour."], ["Day 3–5", "Movement starts to soften."], ["Day 10–14", "Full, smooth result. Review visit."], ["Month 3–4", "Movement gradually returns. Time to book."]]
  },
  care: {
    kicker: "Personal tracker",
    title: "My aftercare",
    lead: "Choose your treatment and date. We’ll show you what to do today.",
    treatment: "Treatment",
    date: "Treatment date",
    save: "Save",
    today: "Today",
    dayN: "Day {n}",
    notYet: "Your treatment is in {n} day(s). Read “Before your treatment”.",
    nextVisit: "Suggested next appointment",
    review: "Review visit",
    phases: {
      botox: [
        [0, 0, "Treatment day", ["Stay upright 4 h.", "No touching or massaging.", "No exercise, sauna or alcohol."]],
        [1, 3, "First days", ["Normal routine and skincare.", "Mild bruises can be covered with make-up.", "Effect begins — be patient."]],
        [4, 13, "Settling", ["The result keeps improving.", "Note any asymmetry for your review."]],
        [14, 30, "Full result", ["Time for your review visit.", "Enjoy your result!"]],
        [31, 9999, "Maintenance", ["Movement returns gradually.", "Book your next session around month 3–4."]]
      ],
      filler: [
        [0, 0, "Treatment day", ["Cold compresses.", "No make-up for 12 h.", "No exercise, alcohol or heat."]],
        [1, 3, "Swelling phase", ["Swelling and tenderness are normal.", "Sleep on your back.", "Watch the warning signs."]],
        [4, 13, "Settling", ["Swelling goes down; the shape refines.", "Avoid dental work and facials."]],
        [14, 60, "Final result", ["Review visit if recommended.", "Keep your skin hydrated and use sunscreen."]],
        [61, 9999, "Maintenance", ["Touch-ups usually every 6–18 months."]]
      ]
    },
    faqTitle: "Frequently asked questions",
    faq: [
      ["Does it hurt?", "Most people feel only a quick pinch. Fillers usually contain a local anaesthetic, and numbing cream can be used."],
      ["Will I look frozen?", "Not with a careful, conservative dose. The goal is a rested look with natural expression."],
      ["What if I don’t like my filler?", "Hyaluronic acid filler can be dissolved with an enzyme called hyaluronidase."],
      ["Can I combine botox and fillers?", "Yes, they work differently and are often combined, in the same visit or separately."],
      ["When will I see the result?", "Botox: 3–14 days. Fillers: immediately, final after the swelling settles (around 2 weeks)."]
    ]
  },
  contact: { call: "Call the clinic", whatsapp: "WhatsApp" },
  disclaimer: "This guide is general information and does not replace the advice of your doctor. Always follow the instructions given by your practitioner.",
  credits: "Photos: Unsplash"
},

es: {
  langName: "Español",
  appTitle: "Botox y Fillers",
  appSub: "Guía para pacientes",
  nav: { home: "Inicio", botox: "Botox", fillers: "Fillers", gallery: "Resultados", care: "Cuidados" },
  install: { btn: "Instalar app", iosTitle: "Instalar en iPhone", ios: "Toca el botón Compartir y luego «Añadir a pantalla de inicio».", android: "Abre el menú del navegador (⋮) y toca «Instalar aplicación» o «Añadir a pantalla de inicio».", close: "Entendido" },
  home: {
    kicker: "Medicina estética",
    title: "Un aspecto descansado y natural.",
    lead: "Todo lo que necesitas saber antes y después de tu tratamiento con toxina botulínica o rellenos dérmicos, en un solo lugar.",
    cards: [
      { tab: "botox", t: "Botox", d: "Suaviza las líneas de expresión de la frente, el entrecejo y alrededor de los ojos." },
      { tab: "fillers", t: "Rellenos (fillers)", d: "Devuelven volumen y contorno a labios, pómulos, mentón y mandíbula." },
      { tab: "gallery", t: "Antes y después", d: "Cómo suelen verse los resultados y cómo evolucionan." },
      { tab: "care", t: "Mis cuidados", d: "Indicaciones día a día tras tu tratamiento, con seguimiento personal." }
    ],
    compareTitle: "¿Botox o filler?",
    compareRows: [
      ["", "Botox", "Filler"],
      ["Qué hace", "Relaja músculos", "Aporta volumen"],
      ["Ideal para", "Arrugas de expresión", "Volumen y contorno"],
      ["Resultado visible", "3–14 días", "Inmediato"],
      ["Duración", "3–4 meses", "6–18 meses"],
      ["Recuperación", "Mínima", "1–3 días de inflamación"]
    ]
  },
  botox: {
    kicker: "Toxina botulínica",
    title: "Botox",
    lead: "Una proteína purificada que se inyecta en cantidades muy pequeñas en músculos concretos de la cara. Los relaja temporalmente y la piel que está encima se alisa. Las arrugas de expresión se suavizan y tu cara sigue moviéndose con naturalidad.",
    facts: [["15–30 min", "Tratamiento"], ["3–14 días", "Efecto completo"], ["3–4 meses", "Duración"], ["Mínima", "Recuperación"]],
    areasTitle: "Zonas más tratadas",
    areas: [
      ["Entrecejo", "Las líneas verticales «11» entre las cejas."],
      ["Frente", "Líneas horizontales al levantar las cejas."],
      ["Patas de gallo", "Líneas finas en el rabillo del ojo."],
      ["Lifting de ceja", "Elevación sutil de la cola de la ceja."],
      ["Bruxismo / mandíbula", "Relaja el masetero y afina el óvalo facial."],
      ["Sudoración excesiva", "Axilas, palmas — indicación médica."]
    ],
    stepsTitle: "Cómo es tu cita",
    steps: ["Consulta: revisamos tus objetivos, historia médica y medicación.", "Se toman fotos y se limpia la piel.", "Se aplican inyecciones muy finas en cada zona (un pinchazo rápido).", "Puedes volver a casi todas tus actividades enseguida."],
    beforeTitle: "Antes del tratamiento",
    before: ["Evita el alcohol 24 horas antes.", "Si tu médico lo autoriza, evita aspirina, ibuprofeno, omega-3 y vitamina E 3–5 días antes (menos hematomas).", "Ven con la piel limpia, sin maquillaje si es posible.", "Avísanos si estás embarazada, en lactancia, enferma o tienes un evento importante en las próximas 2 semanas."],
    afterTitle: "Después del tratamiento",
    after: ["Mantén la cabeza erguida 4 horas — no te tumbes.", "No frotes, masajees ni presiones las zonas tratadas.", "Nada de deporte, sauna, vapor ni yoga caliente durante 24 horas.", "Evita el alcohol 24 horas.", "Si te lo indican, gesticula suavemente (fruncir, subir cejas) la primera hora.", "Puedes maquillarte a las 4–6 horas.", "Espera 2 semanas para valorar el resultado; la revisión suele ser el día 14."],
    sideTitle: "Posibles efectos secundarios",
    side: ["Pequeños habones o algún hematoma leve en los puntos de inyección (horas o pocos días).", "Dolor de cabeza leve el primer día.", "Raro: caída temporal del párpado o la ceja — contacta con la clínica."],
    avoidTitle: "No recomendado si",
    avoid: ["Embarazo o lactancia.", "Enfermedad neuromuscular (p. ej., miastenia gravis).", "Infección o problema activo de la piel en la zona.", "Alergia a algún componente del producto."]
  },
  fillers: {
    kicker: "Ácido hialurónico",
    title: "Rellenos dérmicos",
    lead: "La mayoría de los fillers actuales son de ácido hialurónico, una sustancia que tu piel ya produce de forma natural. Se inyecta como un gel suave que devuelve volumen, define contornos e hidrata — y se puede disolver si es necesario.",
    facts: [["30–60 min", "Tratamiento"], ["Inmediato", "Resultado"], ["6–18 meses", "Duración"], ["1–3 días", "Inflamación"]],
    areasTitle: "Zonas de tratamiento",
    areas: [
      ["Labios", "Hidratación, perfilado o volumen suave."],
      ["Pómulos", "Elevan y devuelven volumen al tercio medio."],
      ["Surcos nasogenianos", "Suavizan las líneas de la nariz a la boca."],
      ["Mentón y mandíbula", "Equilibrio del perfil y definición."],
      ["Ojeras", "Reducen el hundimiento bajo los ojos."],
      ["Skin boosters", "Ácido hialurónico fino para luminosidad e hidratación."]
    ],
    durTitle: "Cuánto dura",
    dur: [["Labios", 8], ["Ojeras", 12], ["Nasogenianos", 12], ["Pómulos", 15], ["Mentón / mandíbula", 18]],
    durUnit: "meses (aprox.)",
    afterTitle: "Cuidados posteriores",
    after: ["La inflamación y sensibilidad son normales 1–3 días; los labios pueden hincharse más.", "Frío local (envuelto en un paño) 10 minutos cada vez.", "Sin maquillaje en la zona durante 12 horas.", "Sin deporte, sauna, alcohol ni bebidas muy calientes 24–48 horas.", "Evita presionar la zona y duerme boca arriba 2 noches.", "Si es posible, sin tratamientos dentales, faciales ni vuelos durante 2 semanas.", "Los pequeños bultitos suelen asentarse solos; masajea solo si te lo indican."],
    urgentTitle: "Busca ayuda inmediata si",
    urgent: ["La piel se vuelve blanca, gris, azulada o moteada.", "Dolor intenso o que va en aumento, desproporcionado.", "Cualquier cambio en la visión.", "Enrojecimiento que se extiende, calor o fiebre (posible infección)."],
    urgentNote: "Llama a tu clínica de inmediato, a cualquier hora. Si no puedes contactar, acude a urgencias."
  },
  gallery: {
    kicker: "Resultados",
    title: "Antes y después",
    lead: "Desliza el control para comparar. Los resultados varían de una persona a otra.",
    illus: "Ilustración orientativa — no es un paciente real.",
    before: "Antes",
    after: "Después",
    cases: [
      { k: "forehead", t: "Arrugas de la frente", s: "Botox · resultado a los 14 días" },
      { k: "eyes", t: "Patas de gallo", s: "Botox · resultado a los 14 días" },
      { k: "lips", t: "Hidratación de labios", s: "Ácido hialurónico · 1 ml" }
    ],
    photosTitle: "En la clínica",
    timelineTitle: "Cómo evoluciona el botox",
    timeline: [["Día 0", "Pequeños habones que desaparecen en una hora."], ["Día 3–5", "El movimiento empieza a suavizarse."], ["Día 10–14", "Resultado completo. Visita de revisión."], ["Mes 3–4", "El movimiento vuelve poco a poco. Momento de pedir cita."]]
  },
  care: {
    kicker: "Seguimiento personal",
    title: "Mis cuidados",
    lead: "Elige tu tratamiento y la fecha. Te mostraremos qué hacer hoy.",
    treatment: "Tratamiento",
    date: "Fecha del tratamiento",
    save: "Guardar",
    today: "Hoy",
    dayN: "Día {n}",
    notYet: "Tu tratamiento es dentro de {n} día(s). Lee «Antes del tratamiento».",
    nextVisit: "Próxima cita sugerida",
    review: "Revisión",
    phases: {
      botox: [
        [0, 0, "Día del tratamiento", ["Cabeza erguida 4 h, sin tumbarte.", "No toques ni masajees.", "Sin deporte, sauna ni alcohol."]],
        [1, 3, "Primeros días", ["Rutina y cosmética habituales.", "Los hematomas leves se pueden tapar con maquillaje.", "El efecto empieza — paciencia."]],
        [4, 13, "Asentamiento", ["El resultado sigue mejorando.", "Anota cualquier asimetría para la revisión."]],
        [14, 30, "Resultado completo", ["Es momento de tu revisión.", "¡Disfruta tu resultado!"]],
        [31, 9999, "Mantenimiento", ["El movimiento vuelve poco a poco.", "Pide tu próxima sesión hacia el mes 3–4."]]
      ],
      filler: [
        [0, 0, "Día del tratamiento", ["Frío local.", "Sin maquillaje 12 h.", "Sin deporte, alcohol ni calor."]],
        [1, 3, "Fase de inflamación", ["La inflamación y sensibilidad son normales.", "Duerme boca arriba.", "Vigila los signos de alarma."]],
        [4, 13, "Asentamiento", ["La inflamación baja y la forma se define.", "Evita dentista y tratamientos faciales."]],
        [14, 60, "Resultado final", ["Revisión si te la recomiendan.", "Hidrata la piel y usa protector solar."]],
        [61, 9999, "Mantenimiento", ["Retoques habitualmente cada 6–18 meses."]]
      ]
    },
    faqTitle: "Preguntas frecuentes",
    faq: [
      ["¿Duele?", "La mayoría solo nota un pinchazo rápido. Los fillers suelen llevar anestesia local y se puede usar crema anestésica."],
      ["¿Me quedará la cara congelada?", "No con una dosis cuidadosa y conservadora. El objetivo es un aspecto descansado con expresión natural."],
      ["¿Y si no me gusta el filler?", "El ácido hialurónico se puede disolver con una enzima llamada hialuronidasa."],
      ["¿Se pueden combinar botox y fillers?", "Sí, actúan de forma distinta y a menudo se combinan, en la misma visita o por separado."],
      ["¿Cuándo veré el resultado?", "Botox: 3–14 días. Fillers: al momento; el definitivo cuando baja la inflamación (unas 2 semanas)."]
    ]
  },
  contact: { call: "Llamar a la clínica", whatsapp: "WhatsApp" },
  disclaimer: "Esta guía es información general y no sustituye el consejo de tu médico. Sigue siempre las indicaciones de tu profesional.",
  credits: "Fotos: Unsplash"
},

uk: {
  langName: "Українська",
  appTitle: "Ботокс і філери",
  appSub: "Посібник для пацієнтів",
  nav: { home: "Головна", botox: "Ботокс", fillers: "Філери", gallery: "Результати", care: "Догляд" },
  install: { btn: "Встановити", iosTitle: "Встановлення на iPhone", ios: "Натисніть «Поділитися», а потім «На початковий екран».", android: "Відкрийте меню браузера (⋮) і натисніть «Встановити застосунок» або «Додати на головний екран».", close: "Зрозуміло" },
  home: {
    kicker: "Естетична медицина",
    title: "Свіжий вигляд. Природно. Це ви.",
    lead: "Усе, що потрібно знати до і після процедури з ботулотоксином або дермальними філерами, в одному місці.",
    cards: [
      { tab: "botox", t: "Ботокс", d: "Розгладжує мімічні зморшки на лобі, між бровами та навколо очей." },
      { tab: "fillers", t: "Дермальні філери", d: "Відновлюють об’єм і контур губ, вилиць, підборіддя та лінії щелепи." },
      { tab: "gallery", t: "До і після", d: "Як зазвичай виглядають результати та як вони розвиваються." },
      { tab: "care", t: "Мій догляд", d: "Поради день за днем після процедури з персональним трекером." }
    ],
    compareTitle: "Ботокс чи філер?",
    compareRows: [
      ["", "Ботокс", "Філер"],
      ["Дія", "Розслаблює м’язи", "Додає об’єм"],
      ["Найкраще для", "Мімічні зморшки", "Об’єм і контур"],
      ["Видимий ефект", "3–14 днів", "Одразу"],
      ["Тривалість", "3–4 місяці", "6–18 місяців"],
      ["Відновлення", "Мінімальне", "1–3 дні набряку"]
    ]
  },
  botox: {
    kicker: "Ботулотоксин",
    title: "Ботокс",
    lead: "Очищений білок, який вводять у дуже малих дозах у певні м’язи обличчя. Він тимчасово розслабляє їх, і шкіра над ними розгладжується. Мімічні зморшки пом’якшуються, а обличчя зберігає природну рухливість.",
    facts: [["15–30 хв", "Процедура"], ["3–14 днів", "Повний ефект"], ["3–4 місяці", "Тривалість"], ["Мінімальне", "Відновлення"]],
    areasTitle: "Найпоширеніші зони",
    areas: [
      ["Міжбрів’я", "Вертикальні зморшки «11» між бровами."],
      ["Лоб", "Горизонтальні зморшки, коли піднімаєте брови."],
      ["«Гусячі лапки»", "Дрібні зморшки в зовнішніх кутиках очей."],
      ["Ліфтинг брів", "Делікатне підняття хвостика брови."],
      ["Бруксизм / щелепа", "Розслаблює жувальний м’яз і стоншує овал обличчя."],
      ["Надмірне потовиділення", "Пахви, долоні — медичне показання."]
    ],
    stepsTitle: "Як проходить візит",
    steps: ["Консультація: ваші побажання, історія хвороб і ліки.", "Фото та очищення шкіри.", "Дуже тонкі ін’єкції в кожну зону (швидкий укол).", "Ви можете одразу повернутися до більшості справ."],
    beforeTitle: "Перед процедурою",
    before: ["Не вживайте алкоголь за 24 години.", "Якщо лікар дозволяє, уникайте аспірину, ібупрофену, риб’ячого жиру та вітаміну E за 3–5 днів (менше синців).", "Приходьте з чистою шкірою, по можливості без макіяжу.", "Повідомте, якщо ви вагітні, годуєте грудьми, хворієте або маєте важливу подію протягом 2 тижнів."],
    afterTitle: "Після процедури",
    after: ["Залишайтеся у вертикальному положенні 4 години — не лягайте.", "Не тріть, не масажуйте й не натискайте на оброблені зони.", "Без спорту, сауни, пари та гарячої йоги 24 години.", "Без алкоголю 24 години.", "Якщо порадять — м’яко рухайте м’язами (хмуртеся, піднімайте брови) першу годину.", "Макіяж можна наносити через 4–6 годин.", "Оцінюйте результат через 2 тижні; контрольний візит зазвичай на 14-й день."],
    sideTitle: "Можливі побічні ефекти",
    side: ["Невеликі папули або легкі синці в місцях уколів (від кількох годин до кількох днів).", "Легкий головний біль у перший день.", "Рідко: тимчасове опущення повіки чи брови — зверніться до клініки."],
    avoidTitle: "Не рекомендовано, якщо",
    avoid: ["Вагітність або грудне вигодовування.", "Нервово-м’язові захворювання (напр., міастенія).", "Інфекція або активне захворювання шкіри в зоні.", "Алергія на будь-який компонент препарату."]
  },
  fillers: {
    kicker: "Гіалуронова кислота",
    title: "Дермальні філери",
    lead: "Більшість сучасних філерів виготовлені з гіалуронової кислоти — речовини, яка природно є у вашій шкірі. Її вводять у вигляді м’якого гелю, що відновлює об’єм, підкреслює контури та зволожує. За потреби філер можна розчинити.",
    facts: [["30–60 хв", "Процедура"], ["Одразу", "Результат"], ["6–18 місяців", "Тривалість"], ["1–3 дні", "Набряк"]],
    areasTitle: "Зони корекції",
    areas: [
      ["Губи", "Зволоження, контур або делікатний об’єм."],
      ["Вилиці", "Підтягують і відновлюють об’єм середньої третини."],
      ["Носогубні складки", "Пом’якшують лінії від носа до рота."],
      ["Підборіддя і щелепа", "Гармонія профілю та чіткість."],
      ["Носослізна борозна", "Зменшує западання під очима."],
      ["Скінбустери", "Легка гіалуронова кислота для сяйва та зволоження."]
    ],
    durTitle: "Скільки триває ефект",
    dur: [["Губи", 8], ["Під очима", 12], ["Носогубні", 12], ["Вилиці", 15], ["Підборіддя / щелепа", 18]],
    durUnit: "місяців (приблизно)",
    afterTitle: "Догляд після процедури",
    after: ["Набряк і чутливість — норма протягом 1–3 днів; губи можуть набрякати сильніше.", "Холодні компреси (загорнуті в тканину) по 10 хвилин.", "Без макіяжу на зоні 12 годин.", "Без спорту, сауни, алкоголю та дуже гарячих напоїв 24–48 годин.", "Не тисніть на зону, спіть на спині 2 ночі.", "За можливості — без стоматолога, косметичних процедур і перельотів 2 тижні.", "Невеликі ущільнення зазвичай минають самі; масажуйте лише за порадою лікаря."],
    urgentTitle: "Негайно зверніться по допомогу, якщо",
    urgent: ["Шкіра біліє, сіріє, синіє або стає плямистою.", "Сильний або наростаючий, непропорційний біль.", "Будь-які зміни зору.", "Почервоніння, що поширюється, жар або температура (можлива інфекція)."],
    urgentNote: "Негайно телефонуйте до клініки в будь-який час. Якщо не вдається зв’язатися — звертайтеся до швидкої допомоги."
  },
  gallery: {
    kicker: "Результати",
    title: "До і після",
    lead: "Пересуньте повзунок, щоб порівняти. Результати в кожної людини різні.",
    illus: "Орієнтовна ілюстрація — не реальний пацієнт.",
    before: "До",
    after: "Після",
    cases: [
      { k: "forehead", t: "Зморшки на лобі", s: "Ботокс · результат через 14 днів" },
      { k: "eyes", t: "«Гусячі лапки»", s: "Ботокс · результат через 14 днів" },
      { k: "lips", t: "Зволоження губ", s: "Гіалуронова кислота · 1 мл" }
    ],
    photosTitle: "У клініці",
    timelineTitle: "Як розвивається ефект ботоксу",
    timeline: [["День 0", "Невеликі папули, що зникають за годину."], ["День 3–5", "Рухи починають пом’якшуватися."], ["День 10–14", "Повний результат. Контрольний візит."], ["Місяць 3–4", "Рухливість поступово повертається. Час записатися."]]
  },
  care: {
    kicker: "Персональний трекер",
    title: "Мій догляд",
    lead: "Оберіть процедуру та дату. Ми покажемо, що робити сьогодні.",
    treatment: "Процедура",
    date: "Дата процедури",
    save: "Зберегти",
    today: "Сьогодні",
    dayN: "День {n}",
    notYet: "Ваша процедура через {n} дн. Прочитайте «Перед процедурою».",
    nextVisit: "Рекомендований наступний візит",
    review: "Контрольний візит",
    phases: {
      botox: [
        [0, 0, "День процедури", ["Вертикальне положення 4 год.", "Не торкайтеся й не масажуйте.", "Без спорту, сауни та алкоголю."]],
        [1, 3, "Перші дні", ["Звичайний режим і догляд.", "Легкі синці можна замаскувати макіяжем.", "Ефект починається — будьте терплячі."]],
        [4, 13, "Стабілізація", ["Результат продовжує покращуватися.", "Занотуйте асиметрію для контрольного візиту."]],
        [14, 30, "Повний результат", ["Час для контрольного візиту.", "Насолоджуйтеся результатом!"]],
        [31, 9999, "Підтримка", ["Рухливість повертається поступово.", "Запишіться на наступну процедуру на 3–4 місяці."]]
      ],
      filler: [
        [0, 0, "День процедури", ["Холодні компреси.", "Без макіяжу 12 год.", "Без спорту, алкоголю та тепла."]],
        [1, 3, "Фаза набряку", ["Набряк і чутливість — це норма.", "Спіть на спині.", "Стежте за тривожними ознаками."]],
        [4, 13, "Стабілізація", ["Набряк спадає, форма уточнюється.", "Уникайте стоматолога та косметичних процедур."]],
        [14, 60, "Остаточний результат", ["Контрольний візит, якщо рекомендовано.", "Зволожуйте шкіру та використовуйте SPF."]],
        [61, 9999, "Підтримка", ["Корекція зазвичай кожні 6–18 місяців."]]
      ]
    },
    faqTitle: "Часті запитання",
    faq: [
      ["Чи це боляче?", "Більшість відчуває лише швидкий укол. Філери зазвичай містять місцевий анестетик, також можна використати знеболювальний крем."],
      ["Обличчя буде «застиглим»?", "Ні, за обережного, помірного дозування. Мета — відпочилий вигляд із природною мімікою."],
      ["А якщо філер мені не сподобається?", "Філер на основі гіалуронової кислоти можна розчинити ферментом гіалуронідазою."],
      ["Чи можна поєднувати ботокс і філери?", "Так, вони діють по-різному й часто поєднуються — за один візит або окремо."],
      ["Коли буде видно результат?", "Ботокс: 3–14 днів. Філери: одразу, остаточно — після спадання набряку (близько 2 тижнів)."]
    ]
  },
  contact: { call: "Зателефонувати до клініки", whatsapp: "WhatsApp" },
  disclaimer: "Цей посібник містить загальну інформацію і не замінює консультацію лікаря. Завжди дотримуйтеся рекомендацій свого фахівця.",
  credits: "Фото: Unsplash"
},

pl: {
  langName: "Polski",
  appTitle: "Botoks i wypełniacze",
  appSub: "Przewodnik dla pacjentów",
  nav: { home: "Start", botox: "Botoks", fillers: "Wypełniacze", gallery: "Efekty", care: "Pielęgnacja" },
  install: { btn: "Zainstaluj", iosTitle: "Instalacja na iPhonie", ios: "Stuknij „Udostępnij”, a następnie „Do ekranu początkowego”.", android: "Otwórz menu przeglądarki (⋮) i stuknij „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.", close: "Rozumiem" },
  home: {
    kicker: "Medycyna estetyczna",
    title: "Wypoczęty, naturalny wygląd.",
    lead: "Wszystko, co warto wiedzieć przed zabiegiem z toksyną botulinową lub wypełniaczem i po nim — w jednym miejscu.",
    cards: [
      { tab: "botox", t: "Botoks", d: "Wygładza zmarszczki mimiczne czoła, lwiej zmarszczki i okolicy oczu." },
      { tab: "fillers", t: "Wypełniacze", d: "Przywracają objętość i kontur ust, policzków, brody i linii żuchwy." },
      { tab: "gallery", t: "Przed i po", d: "Jak zwykle wyglądają efekty i jak się rozwijają." },
      { tab: "care", t: "Moja pielęgnacja", d: "Wskazówki dzień po dniu po zabiegu, z osobistym trackerem." }
    ],
    compareTitle: "Botoks czy wypełniacz?",
    compareRows: [
      ["", "Botoks", "Wypełniacz"],
      ["Działanie", "Rozluźnia mięśnie", "Dodaje objętości"],
      ["Najlepszy na", "Zmarszczki mimiczne", "Objętość i kontur"],
      ["Widoczny efekt", "3–14 dni", "Od razu"],
      ["Trwałość", "3–4 miesiące", "6–18 miesięcy"],
      ["Rekonwalescencja", "Minimalna", "1–3 dni obrzęku"]
    ]
  },
  botox: {
    kicker: "Toksyna botulinowa",
    title: "Botoks",
    lead: "Oczyszczone białko podawane w bardzo małych dawkach do wybranych mięśni twarzy. Czasowo je rozluźnia, dzięki czemu skóra nad nimi się wygładza. Zmarszczki mimiczne łagodnieją, a twarz zachowuje naturalną ekspresję.",
    facts: [["15–30 min", "Zabieg"], ["3–14 dni", "Pełny efekt"], ["3–4 miesiące", "Trwałość"], ["Minimalna", "Rekonwalescencja"]],
    areasTitle: "Najczęstsze obszary",
    areas: [
      ["Lwia zmarszczka", "Pionowe linie „11” między brwiami."],
      ["Czoło", "Poziome zmarszczki przy unoszeniu brwi."],
      ["Kurze łapki", "Drobne zmarszczki w zewnętrznych kącikach oczu."],
      ["Lifting brwi", "Subtelne uniesienie ogona brwi."],
      ["Bruksizm / żuchwa", "Rozluźnia mięsień żwacz i wysmukla owal twarzy."],
      ["Nadpotliwość", "Pachy, dłonie — wskazanie medyczne."]
    ],
    stepsTitle: "Jak wygląda wizyta",
    steps: ["Konsultacja: Twoje oczekiwania, historia zdrowia i przyjmowane leki.", "Zdjęcia i oczyszczenie skóry.", "Bardzo cienkie iniekcje w każdy obszar (szybkie ukłucie).", "Do większości codziennych czynności wracasz od razu."],
    beforeTitle: "Przed zabiegiem",
    before: ["Unikaj alkoholu na 24 godziny przed zabiegiem.", "Jeśli lekarz się zgadza, odstaw aspirynę, ibuprofen, tran i witaminę E na 3–5 dni (mniej siniaków).", "Przyjdź z czystą skórą, najlepiej bez makijażu.", "Poinformuj nas o ciąży, karmieniu piersią, chorobie lub ważnym wydarzeniu w ciągu 2 tygodni."],
    afterTitle: "Po zabiegu",
    after: ["Przez 4 godziny pozostań w pozycji pionowej — nie kładź się.", "Nie pocieraj, nie masuj i nie uciskaj okolic zabiegowych.", "Bez ćwiczeń, sauny, pary i gorącej jogi przez 24 godziny.", "Bez alkoholu przez 24 godziny.", "Jeśli zalecono — delikatnie poruszaj mięśniami (marszcz czoło, unoś brwi) przez pierwszą godzinę.", "Makijaż możesz nałożyć po 4–6 godzinach.", "Efekt oceniaj po 2 tygodniach; wizyta kontrolna zwykle w 14. dniu."],
    sideTitle: "Możliwe działania niepożądane",
    side: ["Małe bąbelki lub lekkie siniaki w miejscach wkłucia (od kilku godzin do kilku dni).", "Lekki ból głowy pierwszego dnia.", "Rzadko: przejściowe opadnięcie powieki lub brwi — skontaktuj się z kliniką."],
    avoidTitle: "Przeciwwskazania",
    avoid: ["Ciąża lub karmienie piersią.", "Choroby nerwowo-mięśniowe (np. miastenia).", "Infekcja lub aktywna zmiana skórna w okolicy zabiegu.", "Alergia na którykolwiek składnik preparatu."]
  },
  fillers: {
    kicker: "Kwas hialuronowy",
    title: "Wypełniacze",
    lead: "Większość nowoczesnych wypełniaczy to kwas hialuronowy — substancja naturalnie obecna w skórze. Podawany jako gładki żel przywraca objętość, modeluje kontur i nawilża. W razie potrzeby można go rozpuścić.",
    facts: [["30–60 min", "Zabieg"], ["Od razu", "Efekt"], ["6–18 miesięcy", "Trwałość"], ["1–3 dni", "Obrzęk"]],
    areasTitle: "Obszary zabiegowe",
    areas: [
      ["Usta", "Nawilżenie, kontur lub delikatna objętość."],
      ["Policzki", "Uniesienie i odbudowa objętości środkowej części twarzy."],
      ["Bruzdy nosowo-wargowe", "Łagodzą linie od nosa do ust."],
      ["Broda i żuchwa", "Harmonia profilu i wyraźny kontur."],
      ["Dolina łez", "Zmniejsza zapadnięcie pod oczami."],
      ["Stymulatory tkankowe", "Lekki kwas hialuronowy dla blasku i nawilżenia."]
    ],
    durTitle: "Jak długo się utrzymuje",
    dur: [["Usta", 8], ["Dolina łez", 12], ["Bruzdy", 12], ["Policzki", 15], ["Broda / żuchwa", 18]],
    durUnit: "miesięcy (ok.)",
    afterTitle: "Pielęgnacja po zabiegu",
    after: ["Obrzęk i tkliwość są normalne przez 1–3 dni; usta mogą puchnąć bardziej.", "Zimne okłady (owinięte w tkaninę) po 10 minut.", "Bez makijażu w tej okolicy przez 12 godzin.", "Bez ćwiczeń, sauny, alkoholu i bardzo gorących napojów przez 24–48 godzin.", "Unikaj ucisku, przez 2 noce śpij na plecach.", "Jeśli to możliwe — bez dentysty, zabiegów na twarz i lotów przez 2 tygodnie.", "Drobne grudki zwykle same się wchłaniają; masuj tylko na zalecenie lekarza."],
    urgentTitle: "Natychmiast szukaj pomocy, jeśli",
    urgent: ["Skóra staje się biała, szara, sina lub marmurkowa.", "Silny lub narastający, nieproporcjonalny ból.", "Jakakolwiek zmiana widzenia.", "Szerzące się zaczerwienienie, ocieplenie lub gorączka (możliwa infekcja)."],
    urgentNote: "Natychmiast zadzwoń do kliniki, o każdej porze. Jeśli nie możesz się dodzwonić — wezwij pomoc doraźną."
  },
  gallery: {
    kicker: "Efekty",
    title: "Przed i po",
    lead: "Przesuń suwak, aby porównać. Efekty różnią się u każdej osoby.",
    illus: "Ilustracja poglądowa — to nie jest prawdziwy pacjent.",
    before: "Przed",
    after: "Po",
    cases: [
      { k: "forehead", t: "Zmarszczki czoła", s: "Botoks · efekt po 14 dniach" },
      { k: "eyes", t: "Kurze łapki", s: "Botoks · efekt po 14 dniach" },
      { k: "lips", t: "Nawilżenie ust", s: "Kwas hialuronowy · 1 ml" }
    ],
    photosTitle: "W klinice",
    timelineTitle: "Jak rozwija się efekt botoksu",
    timeline: [["Dzień 0", "Małe bąbelki znikające w ciągu godziny."], ["Dzień 3–5", "Ruchy zaczynają łagodnieć."], ["Dzień 10–14", "Pełny efekt. Wizyta kontrolna."], ["Miesiąc 3–4", "Mimika stopniowo wraca. Czas umówić wizytę."]]
  },
  care: {
    kicker: "Osobisty tracker",
    title: "Moja pielęgnacja",
    lead: "Wybierz zabieg i datę. Pokażemy, co robić dzisiaj.",
    treatment: "Zabieg",
    date: "Data zabiegu",
    save: "Zapisz",
    today: "Dziś",
    dayN: "Dzień {n}",
    notYet: "Twój zabieg za {n} dni. Przeczytaj „Przed zabiegiem”.",
    nextVisit: "Sugerowana kolejna wizyta",
    review: "Wizyta kontrolna",
    phases: {
      botox: [
        [0, 0, "Dzień zabiegu", ["Pozycja pionowa przez 4 h.", "Nie dotykaj i nie masuj.", "Bez ćwiczeń, sauny i alkoholu."]],
        [1, 3, "Pierwsze dni", ["Normalny tryb dnia i pielęgnacja.", "Lekkie siniaki można zakryć makijażem.", "Efekt się pojawia — cierpliwości."]],
        [4, 13, "Stabilizacja", ["Efekt nadal się poprawia.", "Zanotuj ewentualną asymetrię na kontrolę."]],
        [14, 30, "Pełny efekt", ["Czas na wizytę kontrolną.", "Ciesz się efektem!"]],
        [31, 9999, "Podtrzymanie", ["Mimika stopniowo wraca.", "Umów kolejny zabieg około 3.–4. miesiąca."]]
      ],
      filler: [
        [0, 0, "Dzień zabiegu", ["Zimne okłady.", "Bez makijażu 12 h.", "Bez ćwiczeń, alkoholu i ciepła."]],
        [1, 3, "Faza obrzęku", ["Obrzęk i tkliwość są normalne.", "Śpij na plecach.", "Obserwuj objawy alarmowe."]],
        [4, 13, "Stabilizacja", ["Obrzęk ustępuje, kształt się wyostrza.", "Unikaj dentysty i zabiegów na twarz."]],
        [14, 60, "Efekt końcowy", ["Wizyta kontrolna, jeśli zalecono.", "Nawilżaj skórę i stosuj filtr SPF."]],
        [61, 9999, "Podtrzymanie", ["Korekta zwykle co 6–18 miesięcy."]]
      ]
    },
    faqTitle: "Najczęstsze pytania",
    faq: [
      ["Czy to boli?", "Większość osób czuje tylko szybkie ukłucie. Wypełniacze zwykle zawierają środek znieczulający, można też użyć kremu znieczulającego."],
      ["Czy twarz będzie „zamrożona”?", "Nie przy starannym, umiarkowanym dawkowaniu. Celem jest wypoczęty wygląd i naturalna mimika."],
      ["A jeśli wypełniacz mi się nie spodoba?", "Kwas hialuronowy można rozpuścić enzymem — hialuronidazą."],
      ["Czy można łączyć botoks i wypełniacze?", "Tak, działają inaczej i często się je łączy — podczas jednej wizyty lub osobno."],
      ["Kiedy zobaczę efekt?", "Botoks: 3–14 dni. Wypełniacze: od razu, ostateczny po ustąpieniu obrzęku (ok. 2 tygodni)."]
    ]
  },
  contact: { call: "Zadzwoń do kliniki", whatsapp: "WhatsApp" },
  disclaimer: "Ten przewodnik zawiera informacje ogólne i nie zastępuje porady lekarza. Zawsze stosuj się do zaleceń swojego specjalisty.",
  credits: "Zdjęcia: Unsplash"
}
};
