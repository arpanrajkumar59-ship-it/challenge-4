/*
 * Volunteer Copilot AI - script.js
 * FIFA World Cup 2026 Smart Stadium Operations Control Logic
 * Core modules: Simulation, Translators, AI chatbot, Canvas charts, SVG Heatmaps, QR drawer, FileReader, Route canvases.
 */

// ==========================================================================
// 0. GLOBAL INTERNAL API KEYS CONFIGURATION (DEPLOYMENT DEFAULT KEYS)
// ==========================================================================
const API_CREDENTIALS = {
  geminiKey: "",      // Paste default Gemini API Key here
  mapsKey: "",        // Paste default Google Maps API Key here
  firebaseConfig: ""  // Paste default Firebase Configuration JSON string here
};

// ==========================================================================
// 1. TRANSLATION DICTIONARY
// ==========================================================================
const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_gates: "Gates & Predictions",
    nav_ai: "AI Assistant",
    nav_emergency: "Emergency & Access",
    nav_reports: "Reports & Analytics",
    nav_settings: "Settings & About",
    ticker_title: "Live Operations Feed",
    kpi_visitors: "Today's Visitors",
    kpi_crowd_pct: "Crowd %",
    kpi_volunteers: "Volunteers Online",
    kpi_ai_status: "AI Status",
    widget_gates: "Live Entrance Gates Overview",
    widget_actions: "Quick Actions",
    btn_trigger_emergency: "Emergency",
    btn_consult_ai: "Ask AI",
    btn_accessible_guide: "Access Guide",
    btn_load_data: "Upload Logs",
    stadium_state_label: "Current System Priority",
    gates_view_title: "Stadium Entrance Gates & Live Prediction Model",
    ai_view_title: "Volunteer AI Copilot Assistant",
    ai_welcome_title: "AI Operations Copilot Initialized",
    ai_welcome_body: "Welcome, Officer. I monitor MetLife Stadium sensors, gate counts, and accessibility routes. How can I assist you with operations today?",
    ai_model_lbl: "Model:",
    ai_system_lbl: "Context:",
    ai_suggestions_lbl: "Suggested Queries",
    emergency_view_title: "Safety Console & Accessibility Assistant",
    emerg_trigger_title: "Operations Emergency Center",
    emerg_trigger_body: "Press the emergency button to immediately activate safety protocols. The system will automatically calculate optimal evacuation paths, pinpoint medical units, and notify emergency response personnel.",
    emerg_btn_lbl: "PANIC ALARM",
    emerg_resp_risk: "Risk Level:",
    emerg_resp_action: "Actions:",
    emerg_resp_med: "Medical Center:",
    emerg_resp_route: "Evacuation Path:",
    emerg_resp_reason: "Reasoning:",
    emerg_contacts_lbl: "Emergency Contacts",
    access_hub_title: "Spectator Accessibility Navigator",
    access_hub_body: "Filter specialized routes and find accessible resources based on spectator profiles.",
    profile_wheelchair: "Wheelchair",
    profile_senior: "Seniors",
    profile_blind: "Blind",
    profile_families: "Families",
    access_pois_lbl: "Nearest Accessible Facilities",
    reports_view_title: "Incident Logging, Data Uploads & Analytics",
    incident_form_title: "Report Operations Incident",
    label_incident_title: "Incident Title",
    label_incident_location: "Location / Gate / Section",
    label_incident_priority: "Severity / Priority",
    label_incident_desc: "Details & Observations",
    btn_submit_incident: "Submit Incident Report",
    uploader_title: "Upload Operations Log Data",
    uploader_body: "Upload CSV or JSON files containing customized sensor scans or updated gate counts. The dashboard widgets, statistics tables, and AI prediction cards will automatically sync to the new state.",
    uploader_prompt: "Drag & Drop CSV / JSON here",
    uploader_subtext: "or click to browse local files",
    uploader_format_lbl: "Accepted Formats:",
    analytics_section_title: "Operations Statistical Chart Analysis",
    chart_crowd_title: "Current Gate Load vs Capacity",
    chart_risk_title: "Risk Level Fluctuations (Last 5 scans)",
    settings_view_title: "System Settings & Project Information",
    settings_form_title: "Volunteer Profile & Configuration",
    label_vol_name: "Volunteer User Name",
    label_vol_role: "Operational Duty Role",
    label_system_lang: "Operational Language",
    label_system_theme: "Interface Color Theme",
    label_system_alerts: "Enable Live Emergency Toast Alerts",
    btn_save_settings: "Save Settings",
    about_title: "About Volunteer Copilot AI",
    about_body_1: "Volunteer Copilot AI is a next-generation operational platform engineered for smart stadiums hosting the FIFA World Cup 2026. It provides localized support, sensor telemetry integrations, and data processing models directly to stadium ground officers.",
    weather_title: "Stadium Live Weather",
    schedule_title: "Tournament Schedule",
    maps_router_title: "Google Maps Transit Router"
  },
  es: {
    nav_home: "Inicio",
    nav_gates: "Puertas y Predicciones",
    nav_ai: "Asistente de IA",
    nav_emergency: "Emergencia y Acceso",
    nav_reports: "Informes y Analítica",
    nav_settings: "Ajustes y Acerca de",
    ticker_title: "Feed de Operaciones en Vivo",
    kpi_visitors: "Visitantes de Hoy",
    kpi_crowd_pct: "% de Aforo",
    kpi_volunteers: "Voluntarios en Línea",
    kpi_ai_status: "Estado de IA",
    widget_gates: "Resumen de Puertas en Vivo",
    widget_actions: "Acciones Rápidas",
    btn_trigger_emergency: "Emergencia",
    btn_consult_ai: "Consultar IA",
    btn_accessible_guide: "Guía de Accesibilidad",
    btn_load_data: "Cargar Logs",
    stadium_state_label: "Prioridad del Sistema",
    gates_view_title: "Puertas de Entrada y Modelo de Predicción",
    ai_view_title: "Asistente Copilot IA para Voluntarios",
    ai_welcome_title: "Copilot IA Inicializado",
    ai_welcome_body: "Bienvenido, Oficial. Monitoreo sensores de MetLife Stadium y rutas accesibles. ¿En qué puedo ayudarle hoy?",
    ai_model_lbl: "Modelo:",
    ai_system_lbl: "Contexto:",
    ai_suggestions_lbl: "Consultas Sugeridas",
    emergency_view_title: "Consola de Seguridad y Asistente de Accesibilidad",
    emerg_trigger_title: "Centro de Emergencia de Operaciones",
    emerg_trigger_body: "Presione el botón para activar protocolos de seguridad. El sistema calculará rutas de evacuación, unidades médicas y notificará a las fuerzas de rescate.",
    emerg_btn_lbl: "ALARMA DE PÁNICO",
    emerg_resp_risk: "Nivel de Riesgo:",
    emerg_resp_action: "Acciones:",
    emerg_resp_med: "Centro Médico:",
    emerg_resp_route: "Ruta de Evacuación:",
    emerg_resp_reason: "Razonamiento:",
    emerg_contacts_lbl: "Contactos de Emergencia",
    access_hub_title: "Navegador de Accesibilidad",
    access_hub_body: "Filtre rutas especializadas y encuentre recursos según el perfil del espectador.",
    profile_wheelchair: "Silla de ruedas",
    profile_senior: "Mayores",
    profile_blind: "Invidentes",
    profile_families: "Familias",
    access_pois_lbl: "Instalaciones Accesibles Cercanas",
    reports_view_title: "Registro de Incidentes, Cargas y Analítica",
    incident_form_title: "Reportar Incidente Operativo",
    label_incident_title: "Título de Incidente",
    label_incident_location: "Ubicación / Puerta / Sección",
    label_incident_priority: "Severidad / Prioridad",
    label_incident_desc: "Detalles y Observaciones",
    btn_submit_incident: "Enviar Reporte",
    uploader_title: "Cargar Datos Operativos",
    uploader_body: "Suba archivos CSV o JSON con datos de sensores. El tablero y las predicciones de IA se sincronizarán inmediatamente.",
    uploader_prompt: "Arrastre CSV / JSON aquí",
    uploader_subtext: "o pulse para seleccionar archivos",
    uploader_format_lbl: "Formatos Soportados:",
    analytics_section_title: "Análisis Estadístico de Operaciones",
    chart_crowd_title: "Carga de Puerta vs Capacidad",
    chart_risk_title: "Fluctuaciones de Riesgo (Últimos 5 escaneos)",
    settings_view_title: "Ajustes de Sistema e Información",
    settings_form_title: "Perfil y Configuración de Voluntario",
    label_vol_name: "Nombre de Usuario",
    label_vol_role: "Rol Operativo",
    label_system_lang: "Idioma del Sistema",
    label_system_theme: "Tema de Color",
    label_system_alerts: "Habilitar Alertas Emergentes en Pantalla",
    btn_save_settings: "Guardar Ajustes",
    about_title: "Acerca de Volunteer Copilot IA",
    about_body_1: "Volunteer Copilot AI es una plataforma diseñada para estadios inteligentes del Mundial FIFA 2026. Brinda soporte localizado y procesamiento de datos para oficiales de campo.",
    weather_title: "Clima en el Estadio",
    schedule_title: "Calendario del Torneo",
    maps_router_title: "Rutas Google Maps Simulado"
  },
  hi: {
    nav_home: "होम",
    nav_gates: "गेट और भविष्यवाणियां",
    nav_ai: "एी सहायक",
    nav_emergency: "आपातकाल और पहुंच",
    nav_reports: "रिपोर्ट और विश्लेषिकी",
    nav_settings: "सेटिंग्स और विवरण",
    ticker_title: "लाइव ऑपरेशन्स फीड",
    kpi_visitors: "आज के दर्शक",
    kpi_crowd_pct: "भीड़ प्रतिशत",
    kpi_volunteers: "ऑनलाइन वालंटियर्स",
    kpi_ai_status: "एआई स्थिति",
    widget_gates: "लाइव प्रवेश द्वार समीक्षा",
    widget_actions: "त्वरित कार्रवाई",
    btn_trigger_emergency: "आपातकाल",
    btn_consult_ai: "पूछें",
    btn_accessible_guide: "अभिगम्यता गाइड",
    btn_load_data: "अपलोड",
    stadium_state_label: "सिस्टम प्राथमिकता",
    gates_view_title: "स्टेडियम प्रवेश द्वार और लाइव भविष्यवाणी मॉडल",
    ai_view_title: "वालंटियर एआई कोपायलट सहायक",
    ai_welcome_title: "एआई ऑपरेशन्स कोपायलट सक्रिय",
    ai_welcome_body: "नमस्ते अधिकारी। मैं मेटलाइफ़ स्टेडियम सेंसर, गेट काउंट और सुलभ मार्गों की निगरानी करता हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?",
    ai_model_lbl: "मॉडल:",
    ai_system_lbl: "संदर्भ:",
    ai_suggestions_lbl: "सुझाए गए प्रश्न",
    emergency_view_title: "सुरक्षा कंसोल और सुलभता सहायक",
    emerg_trigger_title: "ऑपरेशन्स आपातकालीन केंद्र",
    emerg_trigger_body: "आपातकालीन सुरक्षा प्रोटोकॉल को तुरंत सक्रिय करने के लिए बटन दबाएं। प्रणाली निकासी मार्ग और चिकित्सा इकाइयों की गणना करेगी।",
    emerg_btn_lbl: "आपातकालीन अलार्म",
    emerg_resp_risk: "जोखिम स्तर:",
    emerg_resp_action: "कार्रवाई:",
    emerg_resp_med: "चिकित्सा केंद्र:",
    emerg_resp_route: "निकासी मार्ग:",
    emerg_resp_reason: "कारण:",
    emerg_contacts_lbl: "आपातकालीन संपर्क",
    access_hub_title: "दर्शक सुलभता नेविगेटर",
    access_hub_body: "दर्शकों की प्रोफाइल के आधार पर सुलभ मार्ग और आवश्यक संसाधन खोजें।",
    profile_wheelchair: "व्हीलचेयर",
    profile_senior: "वरिष्ठ नागरिक",
    profile_blind: "दृष्टिहीन",
    profile_families: "परिवार",
    access_pois_lbl: "निकटतम सुलभ सुविधाएं",
    reports_view_title: "घटना लॉगिंग, डेटा अपलोड और विश्लेषिकी",
    incident_form_title: "ऑपरेशन घटना की रिपोर्ट करें",
    label_incident_title: "घटना का शीर्षक",
    label_incident_location: "स्थान / गेट / अनुभाग",
    label_incident_priority: "गंभीरता / प्राथमिकता",
    label_incident_desc: "विवरण और टिप्पणियां",
    btn_submit_incident: "घटना रिपोर्ट सबमिट करें",
    uploader_title: "ऑपरेशन्स लॉग डेटा अपलोड करें",
    uploader_body: "सेंसर स्कैन डेटा युक्त सीएसवी या जेएसओएन फाइलें अपलोड करें। डैशबोर्ड तुरंत अपडेट हो जाएगा।",
    uploader_prompt: "सीएसवी / जेएसओएन यहाँ खींचें",
    uploader_subtext: "या स्थानीय फाइलों को देखने के लिए क्लिक करें",
    uploader_format_lbl: "स्वीकृत प्रारूप:",
    analytics_section_title: "सांख्यिकीय चार्ट विश्लेषण",
    chart_crowd_title: "वर्तमान गेट लोड बनाम क्षमता",
    chart_risk_title: "जोखिम स्तर में बदलाव (अंतिम 5 स्कैन)",
    settings_view_title: "सिस्टम सेटिंग्स और जानकारी",
    settings_form_title: "वालंटियर प्रोफाइल और विन्यास",
    label_vol_name: "वालंटियर उपयोगकर्ता नाम",
    label_vol_role: "ऑपरेशनल भूमिका",
    label_system_lang: "सिस्टम की भाषा",
    label_system_theme: "इंटरफ़ेस थीम",
    label_system_alerts: "लाइव आपातकालीन सूचनाएं सक्षम करें",
    btn_save_settings: "सेटिंग्स सहेजें",
    about_title: "वालंटियर कोपायलट एआई के बारे में",
    about_body_1: "वालंटियर कोपायलट एआई फीफा विश्व कप 2026 की मेजबानी करने वाले स्मार्ट स्टेडियमों के लिए बनाया गया एक उन्नत प्लेटफार्म है।",
    weather_title: "स्टेडियम का मौसम",
    schedule_title: "प्रतियोगिता अनुसूची",
    maps_router_title: "गूगल मैप्स नेविगेटर"
  },
  fr: {
    nav_home: "Accueil",
    nav_gates: "Portes & Prédictions",
    nav_ai: "Assistant IA",
    nav_emergency: "Urgence & Accès",
    nav_reports: "Rapports & Analyses",
    nav_settings: "Configuration & Info",
    ticker_title: "Flux des opérations en direct",
    kpi_visitors: "Visiteurs du jour",
    kpi_crowd_pct: "Taux d'affluence",
    kpi_volunteers: "Bénévoles en ligne",
    kpi_ai_status: "Statut de l'IA",
    widget_gates: "Vue d'ensemble des portes en direct",
    widget_actions: "Actions Rapides",
    btn_trigger_emergency: "Urgence",
    btn_consult_ai: "Consulter IA",
    btn_accessible_guide: "Guide d'accessibilité",
    btn_load_data: "Charger logs",
    stadium_state_label: "Priorité du système",
    gates_view_title: "Portes d'accès & Modèle de prédiction",
    ai_view_title: "Assistant IA Copilot pour bénévoles",
    ai_welcome_title: "Copilot IA Opérations Initialisé",
    ai_welcome_body: "Bienvenue, officier. Je surveille les capteurs du MetLife Stadium et les itinéraires accessibles. Comment puis-je vous aider aujourd'hui?",
    ai_model_lbl: "Modèle:",
    ai_system_lbl: "Contexte:",
    ai_suggestions_lbl: "Requêtes suggérées",
    emergency_view_title: "Console de sécurité et Assistant d'accessibilité",
    emerg_trigger_title: "Centre d'urgence des opérations",
    emerg_trigger_body: "Appuyez sur le bouton d'urgence pour activer les protocoles de sécurité. Le système calculera les voies d'évacuation et les unités médicales.",
    emerg_btn_lbl: "ALARME DE PANIQUE",
    emerg_resp_risk: "Niveau de Risque:",
    emerg_resp_action: "Actions:",
    emerg_resp_med: "Centre Médical:",
    emerg_resp_route: "Voie d'évacuation:",
    emerg_resp_reason: "Raisonnement:",
    emerg_contacts_lbl: "Contacts d'urgence",
    access_hub_title: "Navigateur d'accessibilité des spectateurs",
    access_hub_body: "Filtrez les itinéraires et trouvez des ressources adaptées selon les profils.",
    profile_wheelchair: "Fauteuil roulant",
    profile_senior: "Séniors",
    profile_blind: "Malvoyants",
    profile_families: "Familles",
    access_pois_lbl: "Équipements accessibles proches",
    reports_view_title: "Journaux d'incidents, Téléchargements & Analyses",
    incident_form_title: "Signaler un incident opérationnel",
    label_incident_title: "Titre de l'incident",
    label_incident_location: "Lieu / Porte / Section",
    label_incident_priority: "Sévérité / Priorité",
    label_incident_desc: "Détails & Observations",
    btn_submit_incident: "Soumettre le rapport",
    uploader_title: "Télécharger les données d'opérations",
    uploader_body: "Téléchargez des fichiers CSV ou JSON contenant les relevés des capteurs. Les widgets se synchroniseront instantanément.",
    uploader_prompt: "Déposer CSV / JSON ici",
    uploader_subtext: "ou cliquer pour parcourir",
    uploader_format_lbl: "Formats acceptés:",
    analytics_section_title: "Analyses Statistiques des Opérations",
    chart_crowd_title: "Affluence vs Capacité des Portes",
    chart_risk_title: "Fluctuations de risque (5 derniers scans)",
    settings_view_title: "Paramètres du système & Informations",
    settings_form_title: "Profil du bénévole & Configuration",
    label_vol_name: "Nom du bénévole",
    label_vol_role: "Rôle opérationnel",
    label_system_lang: "Langue système",
    label_system_theme: "Thème de couleur",
    label_system_alerts: "Activer les alertes pop-up d'urgence",
    btn_save_settings: "Sauvegarder",
    about_title: "À propos de Volunteer Copilot IA",
    about_body_1: "Volunteer Copilot AI est une plateforme opérationnelle de pointe conçue pour les stades intelligents de la Coupe du Monde de la FIFA 2026.",
    weather_title: "Météo en direct",
    schedule_title: "Calendrier des Matchs",
    maps_router_title: "Directions Google Maps Simulé"
  },
  pt: {
    nav_home: "Início",
    nav_gates: "Portões & Previsões",
    nav_ai: "Assistente de IA",
    nav_emergency: "Emergência & Acesso",
    nav_reports: "Relatórios & Análise",
    nav_settings: "Configurações & Info",
    ticker_title: "Feed de Operações ao Vivo",
    kpi_visitors: "Visitantes de Hoje",
    kpi_crowd_pct: "Capacidade Ocupada",
    kpi_volunteers: "Voluntários Online",
    kpi_ai_status: "Status da IA",
    widget_gates: "Visão Geral dos Portões de Entrada",
    widget_actions: "Ações Rápidas",
    btn_trigger_emergency: "Emergência",
    btn_consult_ai: "Consultar IA",
    btn_accessible_guide: "Guia Acessível",
    btn_load_data: "Carregar Logs",
    stadium_state_label: "Prioridade do Sistema",
    gates_view_title: "Portões de Entrada do Estádio & Modelo de Previsão",
    ai_view_title: "Assistente Copilot IA para Voluntários",
    ai_welcome_title: "Copilot IA de Operações Inicializado",
    ai_welcome_body: "Bem-vindo, Oficial. Monitoro sensores do MetLife Stadium e rotas acessíveis. Como posso ajudar com as operações hoje?",
    ai_model_lbl: "Modelo:",
    ai_system_lbl: "Contexto:",
    ai_suggestions_lbl: "Consultas Sugeridas",
    emergency_view_title: "Console de Segurança e Assistente de Acessibilidade",
    emerg_trigger_title: "Centro de Emergência de Operações",
    emerg_trigger_body: "Pressione o botão de emergência para ativar os protocolos. O sistema calculará rotas de evacuação, hospitais de campanha e enviará alertas.",
    emerg_btn_lbl: "ALARME DE PÂNICO",
    emerg_resp_risk: "Nível de Risco:",
    emerg_resp_action: "Ações:",
    emerg_resp_med: "Centro Médico:",
    emerg_resp_route: "Rota de Evacuação:",
    emerg_resp_reason: "Raciocínio:",
    emerg_contacts_lbl: "Contatos de Emergência",
    access_hub_title: "Navegador de Acessibilidade de Espectadores",
    access_hub_body: "Filtre rotas específicas e encontre instalações acessíveis de acordo com os perfis.",
    profile_wheelchair: "Cadeirante",
    profile_senior: "Idosos",
    profile_blind: "Deficientes Visuais",
    profile_families: "Famílias",
    access_pois_lbl: "Instalações Acessíveis Próximas",
    reports_view_title: "Registro de Incidentes, Uploads & Estatísticas",
    incident_form_title: "Relatar Incidente de Operações",
    label_incident_title: "Título do Incidente",
    label_incident_location: "Local / Portão / Seção",
    label_incident_priority: "Severidade / Prioridade",
    label_incident_desc: "Detalhes & Observações",
    btn_submit_incident: "Enviar Relatório",
    uploader_title: "Carregar Dados Operativos",
    uploader_body: "Envie arquivos CSV ou JSON contendo dados de sensores. Os gráficos do painel serão atualizados automaticamente.",
    uploader_prompt: "Arraste CSV / JSON aqui",
    uploader_subtext: "ou clique para navegar localmente",
    uploader_format_lbl: "Formatos Aceitos:",
    analytics_section_title: "Análise Estatística de Gráficos",
    chart_crowd_title: "Carga de Portão vs Capacidade",
    chart_risk_title: "Variação de Risco (Últimos 5 escaneos)",
    settings_view_title: "Ajustes de Sistema & Sobre",
    settings_form_title: "Perfil do Voluntário & Configuração",
    label_vol_name: "Nome de Usuário",
    label_vol_role: "Função Operacional",
    label_system_lang: "Idioma do Sistema",
    label_system_theme: "Tema de Cores",
    label_system_alerts: "Ativar Alertas Flutuantes de Emergência",
    btn_save_settings: "Salvar Configurações",
    about_title: "Sobre o Volunteer Copilot IA",
    about_body_1: "O Volunteer Copilot AI é uma plataforma de operações inteligente desenvolvida para estádios que sediarão a Copa do Mundo FIFA 2026.",
    weather_title: "Clima no Estádio",
    schedule_title: "Agenda de Jogos",
    maps_router_title: "Rotas Google Maps Simulado"
  },
  ar: {
    nav_home: "الرئيسية",
    nav_gates: "البوابات والتوقعات",
    nav_ai: "المساعد",
    nav_emergency: "الطوارئ والوصول",
    nav_reports: "التقارير والتحليلات",
    nav_settings: "الإعدادات وعن النظام",
    ticker_title: "خلاصة العمليات المباشرة",
    kpi_visitors: "زوار اليوم",
    kpi_crowd_pct: "نسبة الحشود",
    kpi_volunteers: "المتطوعون المتصلون",
    kpi_ai_status: "حالة الذكاء الاصطناعي",
    widget_gates: "نظرة عامة على البوابات الدخول",
    widget_actions: "الإجراءات السريعة",
    btn_trigger_emergency: "طوارئ",
    btn_consult_ai: "استشر الذكاء",
    btn_accessible_guide: "دليل الوصول",
    btn_load_data: "تحميل السجلات",
    stadium_state_label: "أولوية النظام الحالية",
    gates_view_title: "بوابات دخول الاستاد ونموذج التنبؤ المباشر",
    ai_view_title: "مساعد الذكاء الاصطناعي للمتطوعين",
    ai_welcome_title: "تم تهيئة مساعد العمليات الذكي",
    ai_welcome_body: "مرحباً بك يا حضرة الضابط. أقوم بمراقبة مستشعرات استاد ميتلايف والبوابات ومسارات الوصول الميسر. كيف يمكنني مساعدتك في العمليات اليوم؟",
    ai_model_lbl: "النموذج:",
    ai_system_lbl: "السياق:",
    ai_suggestions_lbl: "الاستعلامات المقترحة",
    emergency_view_title: "لوحة التحكم بالسلامة ومساعد الوصول الميسر",
    emerg_trigger_title: "مركز طوارئ العمليات",
    emerg_trigger_body: "اضغط على زر الطوارئ لتنشيط بروتوكولات السلامة فوراً. سيقوم النظام بحساب مسارات الإخلاء المثلى وتحديد الوحدات الطبية وإخطار الموظفين.",
    emerg_btn_lbl: "إنذار الذعر",
    emerg_resp_risk: "مستوى المخاطر:",
    emerg_resp_action: "الإجراءات:",
    emerg_resp_med: "المركز الطبي:",
    emerg_resp_route: "مسار الإخلاء:",
    emerg_resp_reason: "السبب والتحليل:",
    emerg_contacts_lbl: "جهات اتصال الطوارئ",
    access_hub_title: "مستكشف مسارات الوصول للمشاهدين",
    access_hub_body: "تصفية مسارات مخصصة والعثور على المرافق الميسرة بناءً على ملفات المشاهدين التعريفية.",
    profile_wheelchair: "الكراسي المتحركة",
    profile_senior: "كبار السن",
    profile_blind: "المكفوفين",
    profile_families: "العائلات",
    access_pois_lbl: "أقرب المرافق الميسرة للوصول",
    reports_view_title: "سجلات الأحداث، تحميل البيانات والتحليلات",
    incident_form_title: "الإبلاغ عن حدث عملياتي",
    label_incident_title: "عنوان الحدث",
    label_incident_location: "الموقع / البوابة / القسم",
    label_incident_priority: "الخطورة / الأولوية",
    label_incident_desc: "التفاصيل والملاحظات",
    btn_submit_incident: "إرسال تقرير الحدث",
    uploader_title: "تحميل سجلات العمليات",
    uploader_body: "تحميل ملفات CSV أو JSON التي تحتوي على مسوحات المستشعرات أو تحديثات أعداد البوابات. ستتم مزامنة لوحة التحكم فوراً.",
    uploader_prompt: "اسحب وأسقط ملف CSV / JSON هنا",
    uploader_subtext: "أو انقر لتصفح الملفات المحلية",
    uploader_format_lbl: "الصيغ المقبولة:",
    analytics_section_title: "التحليل الإحصائي البياني للعمليات",
    chart_crowd_title: "حمل البوابة الحالي مقارنة بالقدرة الاستيعابية",
    chart_risk_title: "تقلبات مستوى المخاطر (آخر 5 مسوحات)",
    settings_view_title: "إعدادات النظام ومعلومات المشروع",
    settings_form_title: "ملف المتطوع الشخصي والتكوين",
    label_vol_name: "اسم المتطوع",
    label_vol_role: "دور المهمة",
    label_system_lang: "لغة النظام",
    label_system_theme: "موضوع الألوان",
    label_system_alerts: "تمكين تنبيهات الطوارئ المنبثقة",
    btn_save_settings: "حفظ الإعدادات",
    about_title: "عن نظام مساعد المتطوعين",
    about_body_1: "مساعد المتطوعين الذكي بالذكاء الاصطناعي هو منصة عمليات مصممة للاستادات الذكية التي تستضيف كأس العالم لكرة القدم FIFA 2026.",
    weather_title: "طقس الاستاد المباشر",
    schedule_title: "جدول المباريات",
    maps_router_title: "خرائط جوجل ترانزيت"
  }
};

// ==========================================================================
// 2. STADIUM APP STATE MANAGEMENT
// ==========================================================================
let STATE = {
  stadium: {
    name: "MetLife Stadium",
    location: "East Rutherford, NJ, USA",
    address: "1 MetLife Stadium Dr, East Rutherford, NJ 07073",
    match: "USA vs England (Group Stage - Match 14)",
    score: "2 - 1",
    minute: 64,
    matchStart: "18:00 UTC",
    capacity: 82500,
    currentVisitors: 72412,
    onlineVolunteers: 184,
    aiStatus: "Optimal",
    emergencyState: "Normal",
    lastUpdated: new Date().toISOString(),
    weather: {
      temperature: 28,
      condition: "Sunny",
      humidity: 62,
      wind: "12 km/h"
    }
  },
  schedule: [],
  gates: [],
  accessibility: {
    elevators: [],
    washrooms: [],
    medicalRooms: [],
    routes: {}
  },
  emergency: {
    nearestMedicalCenter: "North First Aid Base Section 112",
    evacuationRoute: "Exit C and D corridors to fields",
    contactNumbers: {}
  },
  settings: {
    volunteerName: "John Doe",
    volunteerRole: "Operations Lead",
    language: "en",
    theme: "light",
    notificationsEnabled: true,
    photo: null,
    geminiKey: "",
    mapsKey: "",
    firebaseConfig: ""
  },
  incidentLogs: []
};

// Default State Fallback in case JSON loading fails
const DEFAULT_STATE_FALLBACK = {
  gates: [
    { id: "Gate A", name: "North Gate (Gate A)", crowdPercentage: 78, waitingTime: 18, riskLevel: "Medium", flowRate: 115, capacity: 15000, status: "Active", riskTrend: [65, 70, 72, 75, 78], aiRecommendation: "Crowd flow is steady but approaching capacity threshold. Monitor queue growth and prepare to divert families to Gate E.", aiReasoning: "Current flow rate (115/min) is high relative to processing lanes. Gate E is at 52% and has shorter queue lines." },
    { id: "Gate B", name: "East Gate (Gate B)", crowdPercentage: 92, waitingTime: 34, riskLevel: "High", flowRate: 85, capacity: 18000, status: "Critical", riskTrend: [75, 82, 88, 90, 92], aiRecommendation: "Congestion critical. Pause ticket scans for general admissions and redirect incoming spectators to Gate D immediately.", aiReasoning: "Wait time exceeds safety limit of 25 minutes. Gate D has lower density (48%) and open access routes." },
    { id: "Gate C", name: "South Gate (Gate C)", crowdPercentage: 45, waitingTime: 6, riskLevel: "Low", flowRate: 160, capacity: 20000, status: "Active", riskTrend: [55, 50, 48, 46, 45], aiRecommendation: "Flow is highly efficient. Suitable destination for redirected crowd from Gate B.", aiReasoning: "Lowest current density at 45% and highest throughput rate of 160 visitors/min." },
    { id: "Gate D", name: "West Gate (Gate D)", crowdPercentage: 48, waitingTime: 8, riskLevel: "Low", flowRate: 145, capacity: 15000, status: "Active", riskTrend: [40, 42, 45, 46, 48], aiRecommendation: "Underutilized entrance. Ready to absorb additional crowd.", aiReasoning: "Crowd density is 48%, with processing queues under 10 minutes." },
    { id: "Gate E", name: "VIP & Accessible Gate (Gate E)", crowdPercentage: 60, waitingTime: 14, riskLevel: "Medium", flowRate: 90, capacity: 14500, status: "Active", riskTrend: [50, 52, 55, 58, 60], aiRecommendation: "Moderate queues. Reserve capacity for disabled visitors and corporate packages.", aiReasoning: "Accessible gate routing requires dedicated lanes; secondary lanes can support Gate A offload if needed." }
  ],
  schedule: [
    { matchId: "M14", teams: "USA vs ENG", date: "July 17, 2026", time: "18:00", group: "Group A", status: "LIVE" },
    { matchId: "M22", teams: "ESP vs GER", date: "July 21, 2026", time: "20:00", group: "Group C", status: "Upcoming" },
    { matchId: "M35", teams: "FRA vs ARG", date: "July 25, 2026", time: "17:00", group: "Group F", status: "Upcoming" },
    { matchId: "M48", teams: "BRA vs POR", date: "July 29, 2026", time: "21:00", group: "Group H", status: "Upcoming" }
  ],
  accessibility: {
    elevators: [
      { id: "EL-1", name: "Elevator North 1", location: "Section 104, near Gate A", status: "Operational" },
      { id: "EL-2", name: "Elevator South 2", location: "Section 124, near Gate C", status: "Operational" },
      { id: "EL-3", name: "Elevator East 1", location: "Section 144, near Gate B", status: "Operational" },
      { id: "EL-4", name: "Elevator West 2", location: "Section 184, near Gate D", status: "Maintenance" }
    ],
    washrooms: [
      { id: "WR-1", name: "Accessible Restroom A", location: "Section 109, Gate A Concourse", type: "All-Gender/Accessible" },
      { id: "WR-2", name: "Accessible Restroom B", location: "Section 128, Gate C Concourse", type: "Accessible Only" },
      { "id": "WR-3", "name": "Accessible Restroom C", "location": "Section 148, Gate B Concourse", "type": "All-Gender/Accessible" },
      { "id": "WR-4", "name": "Accessible Restroom D", "location": "Section 188, Gate D Concourse", "type": "Accessible Only" }
    ],
    medicalRooms: [
      { id: "MED-1", name: "Main First Aid", location: "Plaza Concourse, near Section 112", phone: "+1-201-555-0199" },
      { id: "MED-2", name: "Secondary Aid Station", location: "Upper Concourse, near Section 301", phone: "+1-201-555-0200" }
    ],
    routes: {
      wheelchair: "Gate C -> South Elevator EL-2 -> Level 1 Concourses -> Wheelchair Seating Deck 144",
      senior: "Gate E -> VIP elevator -> Lower Tier Seating Area",
      blind: "Gate A -> Audio Guide Assist Kiosk -> Tactile Pathing -> Section 102",
      families: "Gate D -> Family Express Lane -> Lower Concourse Restrooms -> Section 130"
    }
  },
  emergency: {
    nearestMedicalCenter: "MetLife Stadium North Trauma Station (Adjacent to Section 112)",
    evacuationRoute: "Proceed calmly out of Gate C or Gate D to Lot B and Lot D assembly fields.",
    contactNumbers: {
      stadiumSecurity: "+1-201-555-9111",
      paramedicHQ: "+1-201-555-9222",
      policeDispatch: "+1-201-555-9333"
    }
  }
};

// ==========================================================================
// 3. INITIALIZATION & CORE TRIGGERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Load State from local crowd-data.json
  fetch("crowd-data.json")
    .then(response => {
      if (!response.ok) throw new Error("File not found or invalid format");
      return response.json();
    })
    .then(data => {
      STATE.stadium = data.stadium || STATE.stadium;
      STATE.gates = data.gates || DEFAULT_STATE_FALLBACK.gates;
      STATE.schedule = data.schedule || DEFAULT_STATE_FALLBACK.schedule;
      STATE.accessibility = data.accessibility || DEFAULT_STATE_FALLBACK.accessibility;
      STATE.emergency = data.emergency || DEFAULT_STATE_FALLBACK.emergency;
      setupAndStart();
    })
    .catch(err => {
      console.warn("Could not fetch crowd-data.json offline. Injecting fallback local variables.", err);
      STATE.gates = DEFAULT_STATE_FALLBACK.gates;
      STATE.schedule = DEFAULT_STATE_FALLBACK.schedule;
      STATE.accessibility = DEFAULT_STATE_FALLBACK.accessibility;
      STATE.emergency = DEFAULT_STATE_FALLBACK.emergency;
      setupAndStart();
    });
}

function setupAndStart() {
  // Initialize Themes & Settings
  loadLocalConfiguration();
  
  // Set up listeners
  setupNavigationControllers();
  setupLanguagesControllers();
  setupSettingsControllers();
  setupIncidentControllers();
  setupEmergencyPanicControllers();
  setupAccessibilityControllers();
  setupChatbotQueryControllers();
  setupDragAndDropControllers();
  setupPopupQRControllers();
  setupProfilePhotoLoaderControllers();
  setupGoogleMapsSimulatorControllers();
  setupStadiumHeatmapSVGClickControllers();

  // Populate UI
  refreshDashboardDisplay();
  triggerNumericalCounters();
  populateTournamentScheduleWidget();
  
  // Initial draw of canvas charts & simulated maps
  setTimeout(() => {
    drawAllCanvasCharts();
    drawGoogleMapsRoute("transit");
  }, 150);

  // Start Live fluctuation loops
  setInterval(simulateLiveTrafficChanges, 4000);
  setInterval(updateLiveTimerClock, 1000);
  setInterval(simulateScoreboardAndMatchMinuteUpdates, 10000);

  // Fade out loader page mask
  const loader = document.getElementById("page-loader-mask");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }

  showToastNotification("success", "System Ready", "Volunteer Copilot AI v1.0.4 Online");
}

// ==========================================================================
// 4. NAVIGATION & VIEWS
// ==========================================================================
function setupNavigationControllers() {
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".dashboard-section");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetView = item.getAttribute("data-target");

      // Active state on sidebar nav item
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");

      // Toggle display of active section panel
      sections.forEach(sec => {
        sec.classList.remove("active");
        if (sec.getAttribute("id") === targetView) {
          sec.classList.add("active");
        }
      });

      // Special re-draw for Canvas charts when the reporting/analytics tab is selected
      if (targetView === "reports-view") {
        setTimeout(drawAllCanvasCharts, 50);
      }
      
      // Special re-draw for Google Maps canvas when emergency/access tab is selected
      if (targetView === "emergency-view") {
        const activeRoute = document.querySelector(".map-route-btn.active");
        const mode = activeRoute ? activeRoute.getAttribute("data-route") : "transit";
        setTimeout(() => { drawGoogleMapsRoute(mode); }, 50);
      }
    });
  });

  // Home Quick navigation buttons (with safety guards)
  const emergencyBtn = document.getElementById("quick-btn-emergency");
  if (emergencyBtn) {
    emergencyBtn.addEventListener("click", () => {
      const navEmerg = document.getElementById("nav-emergency");
      if (navEmerg) navEmerg.click();
    });
  }

  const copilotBtn = document.getElementById("quick-btn-copilot");
  if (copilotBtn) {
    copilotBtn.addEventListener("click", () => {
      const navAi = document.getElementById("nav-ai");
      if (navAi) navAi.click();
    });
  }

  const accessBtn = document.getElementById("quick-btn-accessibility");
  if (accessBtn) {
    accessBtn.addEventListener("click", () => {
      const navEmerg = document.getElementById("nav-emergency");
      if (navEmerg) navEmerg.click();
      const wheelChip = document.querySelector('[data-profile="wheelchair"]');
      if (wheelChip) wheelChip.click();
    });
  }

  const uploadBtn = document.getElementById("quick-btn-upload");
  if (uploadBtn) {
    uploadBtn.addEventListener("click", () => {
      const navReports = document.getElementById("nav-reports");
      if (navReports) navReports.click();
      const dropzone = document.getElementById("drag-drop-zone");
      if (dropzone) dropzone.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function updateLiveTimerClock() {
  const clockEl = document.getElementById("live-clock");
  if (clockEl) {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  }
}

// ==========================================================================
// 5. TRANSLATIONS MANAGER (MULTILINGUAL)
// ==========================================================================
function setupLanguagesControllers() {
  const picker = document.getElementById("lang-picker");
  if (picker) {
    picker.value = STATE.settings.language;
    picker.addEventListener("change", (e) => {
      changeLanguage(e.target.value);
    });
  }
}

function changeLanguage(langCode) {
  if (!TRANSLATIONS[langCode]) return;
  STATE.settings.language = langCode;
  
  // Update lang selectors in settings form
  const settingsSelect = document.getElementById("settings-lang");
  if (settingsSelect) settingsSelect.value = langCode;

  const headerPicker = document.getElementById("lang-picker");
  if (headerPicker) headerPicker.value = langCode;

  // Translate all DOM elements tagged with .lang-txt
  const elements = document.querySelectorAll(".lang-txt");
  elements.forEach(el => {
    const key = el.getAttribute("data-key");
    if (key && TRANSLATIONS[langCode][key]) {
      el.textContent = TRANSLATIONS[langCode][key];
    }
  });

  // Translate placeholder values of inputs
  translatePlaceholders(langCode);

  showToastNotification("success", "Language updated", `Language switched to ${langCode.toUpperCase()}`);
}

function translatePlaceholders(langCode) {
  const chatInput = document.getElementById("chat-user-input");
  if (chatInput) {
    if (langCode === "es") chatInput.placeholder = "Escriba instrucciones o reporte incidentes...";
    else if (langCode === "hi") chatInput.placeholder = "निर्देश टाइप करें या घटना की रिपोर्ट करें...";
    else if (langCode === "fr") chatInput.placeholder = "Tapez des instructions ou signalez un incident...";
    else if (langCode === "pt") chatInput.placeholder = "Escreva instruções ou relate um incidente...";
    else if (langCode === "ar") chatInput.placeholder = "اكتب التعليمات أو أبلغ عن حدث...";
    else chatInput.placeholder = "Type instructions or report an incident...";
  }
}

// ==========================================================================
// 6. VOLUNTEER CONFIGURATION & THEMES
// ==========================================================================
function loadLocalConfiguration() {
  // Load persisted settings
  const stored = localStorage.getItem("copilot_settings");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      STATE.settings = { ...STATE.settings, ...parsed };
    } catch (e) {
      console.error("Error parsing local settings", e);
    }
  }

  // Pre-load default internal API keys if none exist in settings
  if (!STATE.settings.geminiKey && API_CREDENTIALS.geminiKey) {
    STATE.settings.geminiKey = API_CREDENTIALS.geminiKey;
  }
  if (!STATE.settings.mapsKey && API_CREDENTIALS.mapsKey) {
    STATE.settings.mapsKey = API_CREDENTIALS.mapsKey;
  }
  if (!STATE.settings.firebaseConfig && API_CREDENTIALS.firebaseConfig) {
    STATE.settings.firebaseConfig = API_CREDENTIALS.firebaseConfig;
  }

  // Check themes
  applyTheme(STATE.settings.theme);

  // Sync avatar badge in side-panel
  syncUserBadgeDetails();

  // Fill Settings inputs on load
  const nameInput = document.getElementById("settings-name");
  const roleInput = document.getElementById("settings-role");
  const langInput = document.getElementById("settings-lang");
  const themeInput = document.getElementById("settings-theme");
  const notifInput = document.getElementById("settings-notif");
  
  const geminiInput = document.getElementById("api-gemini-key");
  const mapsInput = document.getElementById("api-maps-key");
  const firebaseInput = document.getElementById("api-firebase-config");

  if (nameInput) nameInput.value = STATE.settings.volunteerName;
  if (roleInput) roleInput.value = STATE.settings.volunteerRole;
  if (langInput) langInput.value = STATE.settings.language;
  if (themeInput) themeInput.value = STATE.settings.theme;
  if (notifInput) notifInput.checked = STATE.settings.notificationsEnabled;
  
  if (geminiInput) geminiInput.value = STATE.settings.geminiKey || "";
  if (mapsInput) mapsInput.value = STATE.settings.mapsKey || "";
  if (firebaseInput) firebaseInput.value = STATE.settings.firebaseConfig || "";

  // Initialize APIs if keys exist
  if (STATE.settings.mapsKey) {
    loadGoogleMapsScript(STATE.settings.mapsKey);
  }
  if (STATE.settings.firebaseConfig) {
    loadFirebaseScripts(STATE.settings.firebaseConfig);
  }
}

function applyTheme(theme) {
  const supportedThemes = ["light", "red-light", "blue-light", "green-light", "queer-light", "dark"];
  if (!supportedThemes.includes(theme)) {
    theme = "light";
  }

  STATE.settings.theme = theme;
  
  // Remove all theme classes
  document.body.classList.remove(
    "light-mode", "theme-red-light", 
    "theme-blue-light", "theme-green-light", 
    "theme-queer-light"
  );
  
  // Apply active class
  if (theme === "light") {
    document.body.classList.add("light-mode");
  } else if (theme === "red-light") {
    document.body.classList.add("theme-red-light");
  } else if (theme === "blue-light") {
    document.body.classList.add("theme-blue-light");
  } else if (theme === "green-light") {
    document.body.classList.add("theme-green-light");
  } else if (theme === "queer-light") {
    document.body.classList.add("theme-queer-light");
  }

  // Update theme selectors (Header dropdown and Settings form)
  const headerPicker = document.getElementById("theme-picker");
  if (headerPicker) headerPicker.value = theme;

  const themeSelect = document.getElementById("settings-theme");
  if (themeSelect) themeSelect.value = theme;
}

function syncUserBadgeDetails() {
  const nameEl = document.getElementById("sidebar-name");
  const roleEl = document.getElementById("sidebar-role");
  const avatarEl = document.getElementById("sidebar-avatar");

  if (nameEl) nameEl.textContent = STATE.settings.volunteerName;
  if (roleEl) roleEl.textContent = STATE.settings.volunteerRole;

  // Sync with popup QR texts
  const qrName = document.getElementById("qr-card-name");
  const qrRole = document.getElementById("qr-card-role");
  if (qrName) qrName.textContent = STATE.settings.volunteerName;
  if (qrRole) qrRole.textContent = STATE.settings.volunteerRole;

  if (avatarEl && !STATE.settings.photo) {
    // Generate initials for avatar if no custom photo uploaded
    avatarEl.innerHTML = "";
    const nameParts = STATE.settings.volunteerName.split(" ");
    const initials = nameParts.map(p => p.charAt(0)).join("").substring(0, 2).toUpperCase();
    avatarEl.textContent = initials || "VO";
  }
}

function setupSettingsControllers() {
  // Sync when header dropdown picker changes
  const headerPicker = document.getElementById("theme-picker");
  if (headerPicker) {
    headerPicker.addEventListener("change", (e) => {
      const selectedTheme = e.target.value;
      applyTheme(selectedTheme);
      showToastNotification("success", "Theme Switched", `Active theme: ${selectedTheme.toUpperCase()}`);
      
      // Save changes
      localStorage.setItem("copilot_settings", JSON.stringify(STATE.settings));

      // Re-render Google Map styles if actual map active
      if (window.google && window.google.maps && actualMap) {
        actualMap.setOptions({ styles: getGoogleMapThemeStyles() });
      }

      drawAllCanvasCharts();
    });
  }

  // Settings form submission
  const settingsForm = document.getElementById("settings-form");
  if (settingsForm) {
    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const nameVal = document.getElementById("settings-name").value;
      const roleVal = document.getElementById("settings-role").value;
      const langVal = document.getElementById("settings-lang").value;
      const themeVal = document.getElementById("settings-theme").value;
      const alertsEnabled = document.getElementById("settings-notif").checked;
      
      const geminiVal = document.getElementById("api-gemini-key").value;
      const mapsVal = document.getElementById("api-maps-key").value;
      const firebaseVal = document.getElementById("api-firebase-config").value;

      STATE.settings.volunteerName = nameVal;
      STATE.settings.volunteerRole = roleVal;
      STATE.settings.notificationsEnabled = alertsEnabled;
      STATE.settings.theme = themeVal;
      STATE.settings.language = langVal;
      
      STATE.settings.geminiKey = geminiVal;
      STATE.settings.mapsKey = mapsVal;
      STATE.settings.firebaseConfig = firebaseVal;

      // Save to local storage
      localStorage.setItem("copilot_settings", JSON.stringify(STATE.settings));

      syncUserBadgeDetails();
      applyTheme(themeVal);
      changeLanguage(langVal);

      // Reinitialize APIs if config changed
      if (mapsVal) {
        loadGoogleMapsScript(mapsVal);
      }
      if (firebaseVal) {
        loadFirebaseScripts(firebaseVal);
      }

      showToastNotification("success", "Profile Saved", "Volunteer settings updated successfully");
    });
  }
}

// ==========================================================================
// 7. REAL-TIME DATA SIMULATION ENGINE
// ==========================================================================
function simulateLiveTrafficChanges() {
  if (STATE.stadium.emergencyState === "Active") return; // Stop fluctuations during panic alarm

  let globalPcts = [];
  
  STATE.gates.forEach(gate => {
    // Crowd percentage fluctuates by +/- 2-3%, wait time fluctuates +/- 1-2 min
    const crowdDelta = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const timeDelta = Math.floor(Math.random() * 3) - 1;   // -1 to +1
    const flowDelta = Math.floor(Math.random() * 21) - 10; // -10 to +10

    gate.crowdPercentage = Math.max(30, Math.min(99, gate.crowdPercentage + crowdDelta));
    gate.waitingTime = Math.max(2, Math.min(59, gate.waitingTime + timeDelta));
    gate.flowRate = Math.max(40, Math.min(220, gate.flowRate + flowDelta));

    // Dynamic thresholds updates
    if (gate.crowdPercentage >= 90) {
      gate.riskLevel = "High";
      gate.status = "Critical";
      gate.aiRecommendation = `Congestion extreme. Redirect incoming spectators to other entrances immediately to avoid crushing risks.`;
      gate.aiReasoning = `Density exceeded safety limit of 90%. Wait times reached ${gate.waitingTime} minutes.`;

      // Trigger safety toasts if notifications are enabled
      if (STATE.settings.notificationsEnabled && Math.random() > 0.6) {
        showToastNotification("danger", "Congestion Alert", `Gate ${gate.id.split(" ")[1]} has reached ${gate.crowdPercentage}% load!`);
      }
    } else if (gate.crowdPercentage >= 70) {
      gate.riskLevel = "Medium";
      gate.status = "Warning";
      gate.aiRecommendation = `Crowd flow heavy. Increase lane checkers, guide families to lower density gates.`;
      gate.aiReasoning = `Spectator processing flow is bottlenecking at current capacity.`;
    } else {
      gate.riskLevel = "Low";
      gate.status = "Active";
      gate.aiRecommendation = `Operations optimal. Underutilized gate available for offload.`;
      gate.aiReasoning = `Queue density below thresholds, processing time is minimal (${gate.waitingTime} mins).`;
    }

    // Keep risk trends history (last 5 values)
    gate.riskTrend.push(gate.crowdPercentage);
    if (gate.riskTrend.length > 5) {
      gate.riskTrend.shift();
    }

    globalPcts.push(gate.crowdPercentage);
  });

  // Calculate global statistics
  const avgCrowd = Math.round(globalPcts.reduce((a, b) => a + b, 0) / globalPcts.length);
  STATE.stadium.currentVisitors = Math.min(STATE.stadium.capacity, Math.round(STATE.stadium.currentVisitors + (Math.random() * 120 - 40)));

  // Fluctuate Weather
  simulateWeatherTelemetry();

  // Update dynamic elements
  refreshDashboardDisplay();

  // Sync live stadium state changes to Firebase Cloud Firestore
  syncGatesToFirestore();
}

function simulateWeatherTelemetry() {
  const tempDelta = Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0;
  STATE.stadium.weather.temperature = Math.max(15, Math.min(42, STATE.stadium.weather.temperature + tempDelta));
  
  const humDelta = Math.floor(Math.random() * 3) - 1; // -1 to +1
  STATE.stadium.weather.humidity = Math.max(20, Math.min(95, STATE.stadium.weather.humidity + humDelta));

  // Sync to widget
  const tempEl = document.getElementById("weather-temp");
  const condEl = document.getElementById("weather-cond");
  const humEl = document.getElementById("weather-humidity");
  const windEl = document.getElementById("weather-wind");

  if (tempEl) tempEl.textContent = `${STATE.stadium.weather.temperature}°C`;
  if (humEl) humEl.textContent = `${STATE.stadium.weather.humidity}%`;
  if (windEl) windEl.textContent = STATE.stadium.weather.wind;
}

function simulateScoreboardAndMatchMinuteUpdates() {
  // Increment match minute
  if (STATE.stadium.minute < 90) {
    STATE.stadium.minute++;
    const minEl = document.getElementById("scoreboard-live-minute");
    if (minEl) minEl.textContent = `${STATE.stadium.minute}'`;

    // Random goal score simulation
    if (Math.random() > 0.95) {
      const parts = STATE.stadium.score.split("-").map(s => parseInt(s.trim()));
      const teamScored = Math.random() > 0.5 ? 0 : 1;
      parts[teamScored]++;
      STATE.stadium.score = `${parts[0]} - ${parts[1]}`;

      const scoreEl = document.getElementById("scoreboard-live-digits");
      if (scoreEl) scoreEl.textContent = STATE.stadium.score;

      const teamName = teamScored === 0 ? "USA" : "ENG";
      showToastNotification("warning", "⚽ GOAL SCORED!", `${teamName} has scored! Match is now ${STATE.stadium.score}`);
    }
  }
}

function refreshDashboardDisplay() {
  // Update Top Stats
  const pctEl = document.getElementById("kpi-crowd-pct-txt");
  if (pctEl) {
    const totalPcts = STATE.gates.map(g => g.crowdPercentage);
    const avg = totalPcts.length ? Math.round(totalPcts.reduce((a,b)=>a+b,0)/totalPcts.length) : 68;
    pctEl.textContent = `${avg}%`;
  }
  
  const visitorNumEl = document.getElementById("kpi-visitors-num");
  if (visitorNumEl && STATE.stadium.currentVisitors) {
    visitorNumEl.textContent = STATE.stadium.currentVisitors.toLocaleString();
  }

  // Populate Home Gate list
  populateHomeGateSummary();

  // Populate Gates View grids
  populateGatesDashboardGrid();

  // Update SVG Heatmap nodes
  updateStadiumHeatmapSVG();

  // Redraw charts
  const reportsSec = document.getElementById("reports-view");
  if (reportsSec && reportsSec.classList.contains("active")) {
    drawAllCanvasCharts();
  }
}

function populateHomeGateSummary() {
  const container = document.getElementById("home-gates-summary-container");
  if (!container) return;

  container.innerHTML = "";

  STATE.gates.forEach(gate => {
    const row = document.createElement("div");
    row.className = "gate-overview-row";
    row.style.cursor = "pointer";
    row.addEventListener("click", () => {
      focusAndHighlightGateCard(gate.id);
    });

    // Set colors based on risk
    let barColor = "var(--color-success)";
    if (gate.riskLevel === "High") barColor = "var(--color-danger)";
    else if (gate.riskLevel === "Medium") barColor = "var(--color-warning)";

    row.innerHTML = `
      <div class="gate-info-cell">
        <span class="gate-name-lbl">${gate.name}</span>
        <span class="gate-flow-lbl">${gate.flowRate} visitors/min | ${gate.waitingTime}m wait</span>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <div class="gate-bar-container">
          <div class="gate-bar-fill" style="width: ${gate.crowdPercentage}%; background: ${barColor};"></div>
        </div>
        <span class="gate-stat-badge" style="color: ${barColor}">${gate.crowdPercentage}%</span>
      </div>
    `;
    container.appendChild(row);
  });
}

function populateGatesDashboardGrid() {
  const container = document.getElementById("gates-display-container");
  if (!container) return;

  container.innerHTML = "";

  STATE.gates.forEach(gate => {
    const card = document.createElement("div");
    card.id = `gate-card-${gate.id.replace(/\s+/g, '-')}`;
    
    let borderClass = "";
    let riskBadgeColor = "status-ok";
    if (gate.riskLevel === "High") {
      borderClass = "critical-warning";
      riskBadgeColor = "status-danger";
    } else if (gate.riskLevel === "Medium") {
      riskBadgeColor = "status-warning";
    }

    card.className = `glass-card gate-detail-card ${borderClass}`;

    // Predict future congestion logic
    let predictedTime = Math.max(3, Math.floor(Math.random() * 12) + 2);
    let predictedPct = Math.min(99, gate.crowdPercentage + Math.floor(Math.random() * 10) + 5);
    let recommendationText = gate.aiRecommendation;
    let reasoningText = gate.aiReasoning;

    if (gate.crowdPercentage >= 85) {
      predictedPct = 95;
      recommendationText = "Redirect visitors to Gates C and D immediately.";
      reasoningText = "Current input flow is exceeding gates max scanner throughput limits.";
    }

    card.innerHTML = `
      <div class="gate-card-header">
        <div class="gate-card-title-group">
          <span class="gate-title-txt">${gate.name}</span>
          <span class="gate-subtitle-txt">Capacity limit: ${gate.capacity.toLocaleString()}</span>
        </div>
        <span class="status-badge ${riskBadgeColor}">${gate.riskLevel} Risk</span>
      </div>

      <div class="gate-card-metrics">
        <div class="metric-pill">
          <span class="metric-lbl">Crowd Density</span>
          <span class="metric-val-num" style="color: var(--accent-cyan)">${gate.crowdPercentage}%</span>
        </div>
        <div class="metric-pill">
          <span class="metric-lbl">Queue Time</span>
          <span class="metric-val-num">${gate.waitingTime} mins</span>
        </div>
      </div>

      <!-- Prediction block -->
      <div class="prediction-box">
        <div class="prediction-trend-lbl">
          🔮 Predictive Alert: Expecting ${predictedPct}% in ${predictedTime} mins
        </div>
        <div style="font-size:0.8rem;">
          <strong>Action:</strong> ${recommendationText}
        </div>
        <div class="prediction-reason-lbl">
          <strong>Reason:</strong> ${reasoningText}
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function focusAndHighlightGateCard(gateId) {
  // Redirect to Gates view tab
  document.getElementById("nav-gates").click();
  
  const elementId = `gate-card-${gateId.replace(/\s+/g, '-')}`;
  const card = document.getElementById(elementId);
  if (card) {
    // Clear other highlights
    document.querySelectorAll(".gate-detail-card").forEach(c => c.classList.remove("selected-gate-glow"));
    
    // Highlight active card
    card.classList.add("selected-gate-glow");
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function populateTournamentScheduleWidget() {
  const listEl = document.getElementById("stadium-schedule-list");
  if (!listEl) return;

  listEl.innerHTML = "";
  STATE.schedule.forEach(match => {
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.justifyContent = "space-between";
    row.style.padding = "0.4rem 0";
    row.style.borderBottom = "1px solid var(--glass-border)";
    row.style.fontSize = "0.85rem";

    let statusStyle = "color: var(--text-secondary);";
    if (match.status === "LIVE") {
      statusStyle = "color: var(--color-danger); font-weight: bold; animation: pulseGlow 1s infinite;";
    }

    row.innerHTML = `
      <div>
        <strong>${match.teams}</strong><br>
        <span style="font-size:0.75rem; color:var(--text-secondary);">${match.group} | ${match.date}</span>
      </div>
      <div style="text-align:right; font-family:var(--font-display);">
        <strong>${match.time}</strong><br>
        <span style="${statusStyle}">${match.status}</span>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function triggerNumericalCounters() {
  const counters = document.querySelectorAll(".counter-effect");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"));
    let count = 0;
    const speed = target / 60;
    
    const updateCount = () => {
      if (count < target) {
        count = Math.ceil(count + speed);
        counter.textContent = count.toLocaleString();
        setTimeout(updateCount, 15);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };
    updateCount();
  });
}

// ==========================================================================
// 8. INTERACTIVE SVG STADIUM HEATMAP MODULE
// ==========================================================================
function setupStadiumHeatmapSVGClickControllers() {
  STATE.gates.forEach(gate => {
    const gateSvgId = `svg-gate-${gate.id.replace(/\s+/g, '-')}`;
    const nodeSvgId = `svg-node-${gate.id.replace(/\s+/g, '-')}`;

    const path = document.getElementById(gateSvgId);
    const node = document.getElementById(nodeSvgId);

    if (path) path.addEventListener("click", () => { focusAndHighlightGateCard(gate.id); });
    if (node) node.addEventListener("click", () => { focusAndHighlightGateCard(gate.id); });
  });
}

function updateStadiumHeatmapSVG() {
  STATE.gates.forEach(gate => {
    const gateSvgId = `svg-gate-${gate.id.replace(/\s+/g, '-')}`;
    const nodeSvgId = `svg-node-${gate.id.replace(/\s+/g, '-')}`;

    const path = document.getElementById(gateSvgId);
    const node = document.getElementById(nodeSvgId);

    if (!path || !node) return;

    // Heatmap Colors logic
    let color = "var(--color-success)"; // Green
    let pulseClass = "stadium-node-indicator pulse-strobe-low";

    if (gate.crowdPercentage >= 90) {
      color = "var(--color-danger)"; // Red
      pulseClass = "stadium-node-indicator pulse-strobe-high";
    } else if (gate.crowdPercentage >= 70) {
      color = "var(--color-warning)"; // Amber
      pulseClass = "stadium-node-indicator pulse-strobe-med";
    }

    path.style.fill = color.replace("var", "").replace("(", "").replace(")", ""); // Clean inline fill color
    node.style.fill = color;
    node.setAttribute("class", pulseClass);
  });
}

// ==========================================================================
// 9. AI GEMINI CO PILOT REASONING CHATBOT
// ==========================================================================
function setupChatbotQueryControllers() {
  const form = document.getElementById("chat-submit-form");
  const input = document.getElementById("chat-user-input");
  const chips = document.querySelectorAll(".suggestion-chip");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      processUserChatMessage(text);
      input.value = "";
    });
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const query = chip.getAttribute("data-query");
      processUserChatMessage(query);
    });
  });
}

function processUserChatMessage(query) {
  const history = document.getElementById("chat-history-box");
  if (!history) return;

  // Append user message bubble
  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user";
  userBubble.textContent = query;
  history.appendChild(userBubble);
  history.scrollTop = history.scrollHeight;

  // Append thinking indicator spinner
  const thinking = document.createElement("div");
  thinking.className = "thinking-bubble";
  thinking.id = "ai-thinking-indicator";
  thinking.innerHTML = `
    <span class="dot-spin"></span>
    <span class="dot-spin"></span>
    <span class="dot-spin"></span>
  `;
  history.appendChild(thinking);
  history.scrollTop = history.scrollHeight;

  // Generate response
  const triggerAIResponse = async () => {
    let responseData;
    if (STATE.settings.geminiKey) {
      try {
        responseData = await fetchGeminiAPIResponse(STATE.settings.geminiKey, query);
      } catch (err) {
        console.warn("Gemini API call failed, falling back to local reasoning.", err);
        responseData = generateAIReasoningResponse(query);
      }
    } else {
      responseData = generateAIReasoningResponse(query);
    }

    const spinner = document.getElementById("ai-thinking-indicator");
    if (spinner) spinner.remove();

    const aiBubble = document.createElement("div");
    aiBubble.className = "chat-bubble copilot-ai";

    let riskColor = responseData.riskColor || "var(--color-success)";
    if (responseData.riskLevel === "High") riskColor = "var(--color-danger)";
    else if (responseData.riskLevel === "Medium") riskColor = "var(--color-warning)";

    aiBubble.innerHTML = `
      <div class="chat-ai-response">
        <div class="ai-resp-header">${responseData.title}</div>
        <div class="ai-resp-grid">
          <span class="ai-resp-lbl">Risk Level:</span>
          <span class="ai-resp-val" style="color: ${riskColor}; font-weight:700;">${responseData.riskLevel}</span>
          
          <span class="ai-resp-lbl">Reasoning:</span>
          <span class="ai-resp-val">${responseData.reasoning}</span>
          
          <span class="ai-resp-lbl">Action Code:</span>
          <span class="ai-resp-val" style="color: var(--accent-cyan); font-weight:600;">${responseData.action}</span>
          
          <span class="ai-resp-lbl">Expected Lift:</span>
          <span class="ai-resp-val">${responseData.lift}</span>

          <span class="ai-resp-lbl">Alternative:</span>
          <span class="ai-resp-val">${responseData.alternative}</span>

          <span class="ai-resp-lbl">Confidence:</span>
          <span class="ai-resp-val"><span class="ai-confidence-badge">${responseData.confidence}</span></span>
        </div>
      </div>
    `;

    history.appendChild(aiBubble);
    history.scrollTop = history.scrollHeight;
  };

  setTimeout(triggerAIResponse, 1000);
}

function generateAIReasoningResponse(query) {
  const norm = query.toLowerCase();
  
  // Default values
  let result = {
    title: "Scenario Analysis Completed",
    riskLevel: "Low",
    riskColor: "var(--color-success)",
    reasoning: "Stadium crowd flow parameters are within green thresholds. General monitoring suggested.",
    action: "Maintain current lane scanning configuration and assist VIP entries.",
    lift: "No congestion predicted.",
    alternative: "Keep secondary exits open for general outflow.",
    confidence: "98%"
  };

  // Condition 1: Crowd near Gate B
  if (norm.includes("gate b") || norm.includes("gateb")) {
    result.title = "Critical Congestion Event - Gate B";
    result.riskLevel = "High";
    result.riskColor = "var(--color-danger)";
    result.reasoning = "Crowd density at East Gate B is currently at 92%. Inflow queue limits exceeded. Wait times reached 34 mins.";
    result.action = "Redirect spectators towards Gate D. Stop ticket processing at Gate B lanes 1-5.";
    result.lift = "Reduce queue wait time by 40% (approx 14 minutes) within 6 minutes.";
    result.alternative = "Temporarily pause entrance gates scanners and disperse queue lines toward outer concourse fields.";
    result.confidence = "94%";
  }
  // Condition 2: Route adjustments Gate A
  else if (norm.includes("gate a") || norm.includes("gatea")) {
    result.title = "Flow Optimization - Gate A";
    result.riskLevel = "Medium";
    result.riskColor = "var(--color-warning)";
    result.reasoning = "Gate A current load is 78%. Waiting queues growing at 115 visitors/minute due to search lane delays.";
    result.action = "Open Auxiliary Lane A-6 for family ticket holders and fast-track VIP access.";
    result.lift = "Shave off 8 minutes of queue time and balance density to 65%.";
    result.alternative = "Divert wheelchair and families to VIP Gate E accessibility ramp.";
    result.confidence = "91%";
  }
  // Condition 3: Accessible routes / Wheelchair
  else if (norm.includes("accessible") || norm.includes("wheelchair") || norm.includes("blind")) {
    result.title = "Accessibility Route Validation";
    result.riskLevel = "Low";
    result.riskColor = "var(--color-success)";
    result.reasoning = "Elevator EL-2 (South) and accessibility lanes at Gate E are fully active. Elevator EL-4 (West) is under maintenance.";
    result.action = "Route wheelchair and senior users through Gate C (South) elevator or Gate E VIP entrance.";
    result.lift = "Guarantees step-free paths with zero stairs, minimizing wait times to 5 minutes.";
    result.alternative = "Provide mobile team helper escorts to guide blind visitors from north terminal.";
    result.confidence = "99%";
  }
  // Condition 4: Gate D wait times
  else if (norm.includes("gate d") || norm.includes("gated")) {
    result.title = "Capacity Utilization Scan - Gate D";
    result.riskLevel = "Low";
    result.riskColor = "var(--color-success)";
    result.reasoning = "Gate D is currently underutilized at 48% with a flow rate of 145/min and 8 mins wait.";
    result.action = "Divert incoming traffic from Gate B or transit terminals to Gate D lanes.";
    result.lift = "Redistributes up to 1500 spectators per 10 minutes, keeping queues globally balanced.";
    result.alternative = "Deploy stadium sign displays to guide arrivals from West parking fields.";
    result.confidence = "95%";
  }
  // Condition 5: Medical Emergency
  else if (norm.includes("emergency") || norm.includes("medical") || norm.includes("hurt") || norm.includes("accident")) {
    result.title = "Safety Alert Protocol - Medical Response";
    result.riskLevel = "High";
    result.riskColor = "var(--color-danger)";
    result.reasoning = "Emergency notification received. Ground team indicates injured fan or incident blocking corridors.";
    result.action = "Dispatch Medical First Responder unit from Plaza Station Section 112 immediately. Open Access Gate C path.";
    result.lift = "First aid contact reached within 2 minutes; bypasses stadium general queues.";
    result.alternative = "Instruct nearby volunteers to clear the immediate hallway corridor and guide paramedics.";
    result.confidence = "97%";
  }

  return result;
}

// ==========================================================================
// 10. SAFETY PANIC & EMERGENCY SYSTEM
// ==========================================================================
function setupEmergencyPanicControllers() {
  const panicBtn = document.getElementById("btn-trigger-panic");
  const panel = document.getElementById("emerg-response-panel");

  if (panicBtn) {
    panicBtn.addEventListener("click", () => {
      // Toggle Emergency state
      const isActive = (STATE.stadium.emergencyState === "Active");

      if (!isActive) {
        // Activate Emergency Mode
        STATE.stadium.emergencyState = "Active";
        STATE.stadium.aiStatus = "Emergency Mode";
        
        panicBtn.textContent = "DEACTIVATE SYSTEM ALARM";
        panicBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
        panicBtn.style.boxShadow = "0 0 30px rgba(16, 185, 129, 0.4)";

        // Set all gates to emergency evac recommendations
        STATE.gates.forEach(g => {
          g.riskLevel = "High";
          g.crowdPercentage = 95;
          g.waitingTime = 0;
          g.aiRecommendation = "EVACUATE IMMEDIATELY. Open all turnstiles and security gates.";
        });

        // Show info panel
        if (panel) {
          panel.style.display = "block";
          document.getElementById("emerg-resp-priority").textContent = "CRITICAL PROTOCOL LEVEL RED ACTIVE";
          document.getElementById("emerg-resp-risk").textContent = "Evacuation alarm triggered by Operations Lead.";
          document.getElementById("emerg-resp-action").textContent = "Evacuate spectator blocks to Lot B and South Field. Force open gates A-E.";
          document.getElementById("emerg-resp-med").textContent = "All units mobilized (Section 112 and Upper Concourse 301)";
          document.getElementById("emerg-resp-route").textContent = "Corridors -> Main Plaza External Exit lanes";
          document.getElementById("emerg-resp-reason").textContent = "Emergency manual panic trigger requires stadium-wide crowd dispersion.";
        }

        // Ticker Alert update
        const tickerTrack = document.getElementById("live-news-track");
        if (tickerTrack) {
          tickerTrack.innerHTML = '<span style="color: var(--color-danger); font-weight:800;">🚨 EMERGENCY ALERT: STADIUM EVACUATION ACTIVE. PROCEED TO NEAREST EXITS IMMEDIATELY.</span>';
        }

        // Badge update
        const statePill = document.getElementById("stadium-state-pill");
        if (statePill) {
          statePill.className = "status-badge status-danger";
          statePill.textContent = "EVACUATION MODE";
        }

        showToastNotification("danger", "EMERGENCY PROTOCOL ACTIVE", "All gates set to evacuation status.");
      } else {
        // Deactivate Emergency Mode
        STATE.stadium.emergencyState = "Normal";
        STATE.stadium.aiStatus = "Optimal";

        panicBtn.textContent = "PANIC ALARM";
        panicBtn.style.background = "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)";
        panicBtn.style.boxShadow = "0 0 40px rgba(239, 68, 68, 0.5)";

        // Restore gates defaults
        STATE.gates = JSON.parse(JSON.stringify(DEFAULT_STATE_FALLBACK.gates));

        if (panel) panel.style.display = "none";

        // Ticker restore
        const tickerTrack = document.getElementById("live-news-track");
        if (tickerTrack) {
          tickerTrack.innerHTML = '<span>Match kick-off on schedule.</span><span>All volunteer checkpoints initialized.</span><span>Gate B showing higher crowd flow.</span>';
        }

        // Badge restore
        const statePill = document.getElementById("stadium-state-pill");
        if (statePill) {
          statePill.className = "status-badge status-ok";
          statePill.textContent = "Operations Safe";
        }

        showToastNotification("success", "ALARM RESTORED", "Stadium operations reverted to normal.");
      }

      refreshDashboardDisplay();
    });
  }
}

// ==========================================================================
// 11. ACCESSIBILITY NAVIGATION MAPPER
// ==========================================================================
function setupAccessibilityControllers() {
  const chips = document.querySelectorAll(".access-filter-chip");
  
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      const profile = chip.getAttribute("data-profile");
      renderAccessibilityDetails(profile);
    });
  });

  // Default display initialization
  renderAccessibilityDetails("wheelchair");
}

function renderAccessibilityDetails(profile) {
  const title = document.getElementById("access-profile-title");
  const stepsContainer = document.getElementById("access-steps-list");
  const poiContainer = document.getElementById("access-poi-container");

  if (!stepsContainer || !poiContainer) return;

  stepsContainer.innerHTML = "";
  poiContainer.innerHTML = "";

  // Title text updates
  const profileName = profile.charAt(0).toUpperCase() + profile.slice(1);
  title.textContent = `${profileName} Access Routing Plan`;

  // 1. Generate Route Steps
  const routeString = STATE.accessibility.routes[profile] || "Follow general concourse guide lines.";
  const steps = routeString.split("->");

  steps.forEach((step, idx) => {
    const row = document.createElement("div");
    row.className = "route-step-row";
    row.innerHTML = `
      <div class="route-step-dot">${idx + 1}</div>
      <div class="route-step-text">${step.trim()}</div>
    `;
    stepsContainer.appendChild(row);
  });

  // 2. Populate Nearest POIs based on profile type
  let filteredPois = [];
  if (profile === "wheelchair") {
    // Show elevators and all-gender bathrooms
    filteredPois = [
      { name: "Elevator EL-2", detail: STATE.accessibility.elevators[1].location },
      { name: "Restroom WR-1", detail: STATE.accessibility.washrooms[0].location },
      { name: "First Aid MED-1", detail: STATE.accessibility.medicalRooms[0].location }
    ];
  } else if (profile === "senior") {
    filteredPois = [
      { name: "VIP Gate E", detail: "Level 1 VIP express elevator" },
      { name: "Restroom WR-2", detail: STATE.accessibility.washrooms[1].location },
      { name: "Medical Room MED-2", detail: STATE.accessibility.medicalRooms[1].location }
    ];
  } else if (profile === "blind") {
    filteredPois = [
      { name: "Tactile Kiosk A", detail: "Concourse Main Gate A" },
      { name: "Audio Beacon 104", detail: "Near North Section seating" },
      { name: "Support Hub", detail: "Plaza Central Desk" }
    ];
  } else { // Families
    filteredPois = [
      { name: "Restroom WR-3", detail: STATE.accessibility.washrooms[2].location + " (All-Gender Family Unit)" },
      { name: "Family Lane Gate D", detail: "Express check-in lanes" },
      { name: "Stroller Parking", detail: "Section 130 storage hub" }
    ];
  }

  filteredPois.forEach(poi => {
    const box = document.createElement("div");
    box.style.background = "rgba(255, 255, 255, 0.02)";
    box.style.padding = "0.75rem";
    box.style.borderRadius = "8px";
    box.style.border = "1px solid var(--glass-border)";
    box.innerHTML = `
      <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">${poi.name}</div>
      <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem;">${poi.detail}</div>
    `;
    poiContainer.appendChild(box);
  });
}

// ==========================================================================
// 12. INCIDENT REPORTING
// ==========================================================================
function setupIncidentControllers() {
  const form = document.getElementById("incident-report-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("incident-title").value.trim();
    const location = document.getElementById("incident-location").value;
    const priority = document.getElementById("incident-priority").value;
    const desc = document.getElementById("incident-desc").value.trim();

    if (!title || !desc) return;

    // Create incident object
    const incident = {
      id: "INC-" + (STATE.incidentLogs.length + 101),
      title: title,
      location: location,
      priority: priority,
      description: desc,
      status: "Logged & AI Evaluated",
      timestamp: new Date().toLocaleTimeString(),
      aiSummary: `Officer reports: "${title}" at ${location}. Priority severity evaluated as ${priority}.`,
      aiAction: getAIIncidentAction(location, priority)
    };

    STATE.incidentLogs.push(incident);
    syncIncidentToFirestore(incident);

    // Dynamic alert trigger
    let toastType = "success";
    if (priority === "High") toastType = "danger";
    else if (priority === "Medium") toastType = "warning";

    showToastNotification(toastType, `Incident ${incident.id} Logged`, `Suggested: ${incident.aiAction}`);

    // Append report log output card in reports view
    appendIncidentReportToUI(incident);

    // Reset Form
    form.reset();
  });
}

function getAIIncidentAction(loc, priority) {
  if (priority === "High") {
    return `Deploy response squad immediately to ${loc}. Divert pedestrian flow to neighboring corridors.`;
  } else if (priority === "Medium") {
    return `Alert nearby section supervisors. Send mobile assistants to inspect ${loc} and report details.`;
  }
  return `Log filed in stadium database. Review at close-of-match audit.`;
}

function appendIncidentReportToUI(incident) {
  const formCard = document.getElementById("incident-report-form").closest(".glass-card");
  
  // Create or retrieve incident logs listing container
  let container = document.getElementById("logged-incidents-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "logged-incidents-container";
    container.style.marginTop = "2rem";
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.gap = "1rem";
    formCard.appendChild(container);
  }

  const card = document.createElement("div");
  card.style.background = "rgba(255, 255, 255, 0.02)";
  card.style.border = "1px solid var(--glass-border)";
  card.style.borderRadius = "12px";
  card.style.padding = "1rem";
  card.style.animation = "sectionSlideIn 0.4s ease";

  let badgeColor = "var(--color-success)";
  if (incident.priority === "High") badgeColor = "var(--color-danger)";
  else if (incident.priority === "Medium") badgeColor = "var(--color-warning)";

  card.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem; margin-bottom: 0.5rem;">
      <span style="font-family: var(--font-display); font-weight:700; color: var(--accent-cyan);">${incident.id}: ${incident.title}</span>
      <span style="font-size:0.75rem; background: ${badgeColor}; color:#fff; padding: 0.15rem 0.5rem; border-radius: 4px; font-weight:bold;">${incident.priority}</span>
    </div>
    <div style="font-size:0.85rem; color: var(--text-secondary); line-height: 1.4; display: flex; flex-direction:column; gap:0.25rem;">
      <span><strong>Location:</strong> ${incident.location} | <strong>Time:</strong> ${incident.timestamp}</span>
      <span><strong>Report details:</strong> ${incident.description}</span>
      <span style="border-top:1px dashed var(--glass-border); margin-top:0.5rem; padding-top:0.5rem; color: #fff;">
        ⚡ <strong>AI Operations Action:</strong> ${incident.aiAction}
      </span>
      <span><strong>Status:</strong> <span style="color: var(--accent-cyan); font-weight:600;">${incident.status}</span></span>
    </div>
  `;

  // Insert at top of container
  container.insertBefore(card, container.firstChild);
}

// ==========================================================================
// 13. DRAG AND DROP CSV & JSON LOADER ENGINE
// ==========================================================================
function setupDragAndDropControllers() {
  const dropzone = document.getElementById("drag-drop-zone");
  const fileInput = document.getElementById("file-uploader-element");

  if (!dropzone || !fileInput) return;

  // Clicking dropzone triggers hidden file selector
  dropzone.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length) {
      parseUploadedOperationsFile(e.target.files[0]);
    }
  });

  // Drag over effects
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");

    if (e.dataTransfer.files.length) {
      parseUploadedOperationsFile(e.dataTransfer.files[0]);
    }
  });
}

function parseUploadedOperationsFile(file) {
  const reader = new FileReader();

  if (file.name.endsWith(".json")) {
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        if (json.gates && Array.isArray(json.gates)) {
          // Merge gates statuses
          json.gates.forEach(uploadedGate => {
            const gate = STATE.gates.find(g => g.id === uploadedGate.id);
            if (gate) {
              gate.crowdPercentage = uploadedGate.crowdPercentage || gate.crowdPercentage;
              gate.waitingTime = uploadedGate.waitingTime || gate.waitingTime;
              gate.flowRate = uploadedGate.flowRate || gate.flowRate;
              if (uploadedGate.riskLevel) gate.riskLevel = uploadedGate.riskLevel;
            }
          });

          refreshDashboardDisplay();
          drawAllCanvasCharts();
          showToastNotification("success", "JSON Sync Successful", "Stadium gates statistics updated.");
        } else {
          showToastNotification("danger", "Invalid JSON Format", "Ensure root object contains a 'gates' array.");
        }
      } catch (err) {
        showToastNotification("danger", "Upload Parse Error", "JSON syntax is malformed.");
      }
    };
    reader.readAsText(file);
  } else if (file.name.endsWith(".csv")) {
    reader.onload = (e) => {
      try {
        const csvText = e.target.result;
        const lines = csvText.split("\n");
        if (lines.length < 2) throw new Error("CSV has no data rows");

        // Simple CSV parser
        const headers = lines[0].split(",").map(h => h.trim().toLowerCase());
        const gateIdx = headers.indexOf("gate");
        const crowdIdx = headers.indexOf("crowdpercentage");
        const waitIdx = headers.indexOf("waitingtime");

        if (gateIdx === -1 || crowdIdx === -1) {
          throw new Error("Missing required columns: 'gate' and 'crowdPercentage'");
        }

        let updatedCount = 0;
        for (let i = 1; i < lines.length; i++) {
          if (!lines[i].trim()) continue;
          const cols = lines[i].split(",").map(c => c.trim());

          const gateName = cols[gateIdx];
          const gate = STATE.gates.find(g => g.id.toLowerCase().includes(gateName.toLowerCase()) || g.name.toLowerCase().includes(gateName.toLowerCase()));

          if (gate) {
            gate.crowdPercentage = Math.max(0, Math.min(100, parseInt(cols[crowdIdx]) || gate.crowdPercentage));
            if (waitIdx !== -1) {
              gate.waitingTime = Math.max(0, Math.min(120, parseInt(cols[waitIdx]) || gate.waitingTime));
            }
            updatedCount++;
          }
        }

        if (updatedCount > 0) {
          refreshDashboardDisplay();
          drawAllCanvasCharts();
          showToastNotification("success", "CSV Sync Successful", `Updated statistics for ${updatedCount} gates.`);
        } else {
          showToastNotification("warning", "No Matches Found", "Could not map gate headers to existing entries.");
        }
      } catch (err) {
        showToastNotification("danger", "CSV Parse Error", err.message || "Ensure formatting is comma-separated.");
      }
    };
    reader.readAsText(file);
  } else {
    showToastNotification("danger", "Unsupported File Type", "Please upload a valid .csv or .json file.");
  }
}

// ==========================================================================
// 14. GOOGLE MAPS TRANSIT ROUTER SIMULATOR (CANVAS PATH ROUTING)
// ==========================================================================
function setupGoogleMapsSimulatorControllers() {
  const mapBtns = document.querySelectorAll(".map-route-btn");
  mapBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      mapBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const routeType = btn.getAttribute("data-route");
      drawGoogleMapsRoute(routeType);
    });
  });
}

function drawGoogleMapsRoute(routeType) {
  // If actual Google Map is initialized, route using Google Directions
  if (window.google && window.google.maps && directionsService) {
    let mode = "TRANSIT";
    if (routeType === "walking") mode = "WALKING";
    else if (routeType === "highway") mode = "DRIVING";
    else if (routeType === "shuttle") mode = "DRIVING"; // Route via driving
    
    calculateActualRoute(mode);
    return;
  }

  const canvas = document.getElementById("maps-renderer-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  
  // Set sizes
  canvas.width = rect.width;
  canvas.height = 300;

  const isLight = document.body.classList.contains("light-mode");
  const mapBgColor = isLight ? "#f1f5f9" : "#111028";
  const roadColor = isLight ? "#ffffff" : "#201e40";
  const waterColor = isLight ? "#bae6fd" : "#0c2847";
  const textColor = isLight ? "#0f172a" : "#ffffff";
  const subTextColor = isLight ? "#64748b" : "#94a3b8";

  // 1. Draw Map grid background
  ctx.fillStyle = mapBgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Draw Hackensack River shape (Blue water band on left/bottom)
  ctx.fillStyle = waterColor;
  ctx.beginPath();
  ctx.arc(-20, 300, 160, 0, Math.PI * 2);
  ctx.fill();

  // 3. Draw Road layout meshes
  ctx.strokeStyle = roadColor;
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Route highway grid
  ctx.beginPath();
  ctx.moveTo(50, 20);
  ctx.lineTo(250, 180);
  ctx.lineTo(450, 80);
  ctx.stroke();

  // Transit rail grid
  ctx.beginPath();
  ctx.moveTo(10, 280);
  ctx.lineTo(250, 180);
  ctx.stroke();

  // Concourse side lanes
  ctx.beginPath();
  ctx.moveTo(250, 180);
  ctx.lineTo(220, 280);
  ctx.moveTo(250, 180);
  ctx.lineTo(340, 280);
  ctx.stroke();

  // 4. Draw MetLife Stadium location oval (Destination center)
  ctx.fillStyle = "rgba(138,43,226,0.3)";
  ctx.strokeStyle = "var(--accent-cyan)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(250, 180, 28, 0, Math.PI*2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = "bold 9px Outfit";
  ctx.textAlign = "center";
  ctx.fillText("MetLife Stadium", 250, 184);

  // 5. Render Active Route Highlights
  let routePath = [];
  let routeStrokeColor = "var(--accent-cyan)";
  let routeText = "";

  if (routeType === "transit") {
    // Rail line highlight
    routePath = [ [10, 280], [250, 180] ];
    routeStrokeColor = "#38bdf8"; // Light Blue
    routeText = "Transit route active. Secaucus Shuttle arriving in 12 mins. Capacity: Normal.";
  } else if (routeType === "walking") {
    // Pedestrian lanes from south lot
    routePath = [ [220, 280], [250, 180] ];
    routeStrokeColor = "#34d399"; // Emerald Green
    routeText = "Pedestrian pathway route. Lot C walkway clear of queues. Average time: 6 mins.";
  } else if (routeType === "highway") {
    // Main Highway turnpike exit path
    routePath = [ [50, 20], [250, 180] ];
    routeStrokeColor = "#f59e0b"; // Warning Amber
    routeText = "Highway 120 / Route 3 active. Vehicle density moderate. Exits showing 10 min delays.";
  } else { // Shuttle
    // From east hotels
    routePath = [ [450, 80], [250, 180] ];
    routeStrokeColor = "#ec4899"; // Pink Magenta
    routeText = "Volunteer Shuttle Route E operating on dedicated lanes. Clear of traffic.";
  }

  // Draw active path stroke
  ctx.strokeStyle = routeStrokeColor;
  ctx.lineWidth = 6;
  ctx.beginPath();
  routePath.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt[0], pt[1]);
    else ctx.lineTo(pt[0], pt[1]);
  });
  ctx.stroke();

  // Draw starting pin circle
  const startPt = routePath[0];
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(startPt[0], startPt[1], 8, 0, Math.PI*2);
  ctx.fill();
  
  ctx.fillStyle = routeStrokeColor;
  ctx.beginPath();
  ctx.arc(startPt[0], startPt[1], 4, 0, Math.PI*2);
  ctx.fill();

  // Draw dynamic labels in text
  const labelEl = document.getElementById("map-route-details-txt");
  if (labelEl) labelEl.textContent = routeText;
}

// ==========================================================================
// 15. VOLUNTEER IDENTITY AND QR CODE GENERATION
// ==========================================================================
function setupPopupQRControllers() {
  const popup = document.getElementById("qr-popup-mask");
  const openBtn = document.getElementById("open-qr-btn");
  const closeBtn = document.getElementById("qr-close-btn");

  if (!popup) return;

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      popup.style.display = "flex";
      drawVolunteerQR();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      popup.style.display = "none";
    });
  }

  // Click outside popup to close
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
}

function drawVolunteerQR() {
  const canvas = document.getElementById("qr-code-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const size = 160;

  ctx.clearRect(0, 0, size, size);

  // Background white
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  // Draw QR corner squares (Position detection patterns)
  ctx.fillStyle = "#000000";
  
  // Top-left
  drawQRCornerSquare(ctx, 5, 5, 35);
  // Top-right
  drawQRCornerSquare(ctx, 120, 5, 35);
  // Bottom-left
  drawQRCornerSquare(ctx, 5, 120, 35);

  // Draw randomized black block layouts to simulate QR data codes
  ctx.fillStyle = "#000000";
  const blockSize = 5;
  for (let y = 5; y < size - 5; y += blockSize) {
    for (let x = 5; x < size - 5; x += blockSize) {
      // Avoid overwriting the corner squares
      const inTopLeft = (x < 45 && y < 45);
      const inTopRight = (x > 115 && y < 45);
      const inBottomLeft = (x < 45 && y > 115);

      if (!inTopLeft && !inTopRight && !inBottomLeft) {
        // Random fill dot
        if (Math.random() > 0.45) {
          ctx.fillRect(x, y, blockSize, blockSize);
        }
      }
    }
  }

  // Draw small decorative cyan/indigo box in center
  ctx.fillStyle = "#0891b2";
  ctx.fillRect(68, 68, 24, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 9px Outfit";
  ctx.textAlign = "center";
  ctx.fillText("FIFA", 80, 83);
}

function drawQRCornerSquare(ctx, x, y, size) {
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, size, size);
  
  ctx.fillStyle = "#000000";
  ctx.fillRect(x + 8, y + 8, size - 16, size - 16);
}

// ==========================================================================
// 16. VOLUNTEER IDENTITY PHOTO UPLOADING (FILEREADER)
// ==========================================================================
function setupProfilePhotoLoaderControllers() {
  const photoInput = document.getElementById("settings-photo-file");
  const avatarWrapper = document.getElementById("badge-upload-trigger");

  if (!photoInput || !avatarWrapper) return;

  // Clicking sidebar avatar triggers file input select
  avatarWrapper.addEventListener("click", () => {
    photoInput.click();
  });

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      loadProfilePhoto(file);
    }
  });
}

function loadProfilePhoto(file) {
  if (!file.type.startsWith("image/")) {
    showToastNotification("danger", "Invalid File Type", "Please upload an image file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    STATE.settings.photo = dataUrl;

    // Update avatar badges immediately
    const sidebarAvatar = document.getElementById("sidebar-avatar");
    if (sidebarAvatar) {
      sidebarAvatar.innerHTML = `<img src="${dataUrl}" alt="Volunteer profile photo">`;
    }

    showToastNotification("success", "Photo uploaded", "Volunteer identity profile image updated.");
  };
  reader.readAsDataURL(file);
}

// ==========================================================================
// 17. CUSTOM CANVAS CHARTS DRAWING PIPELINE (NO LIBRARIES)
// ==========================================================================
function drawAllCanvasCharts() {
  drawCrowdDensityChart();
  drawRiskTrendChart();
}

function getCanvasContextAndScale(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  // Adjust coordinates for retina screens
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  return { ctx, width: rect.width, height: rect.height };
}

function drawCrowdDensityChart() {
  const chartData = getCanvasContextAndScale("chart-crowd-density");
  if (!chartData) return;

  const { ctx, width, height } = chartData;

  // Clear
  ctx.clearRect(0, 0, width, height);

  // Styling properties
  const isLight = document.body.classList.contains("light-mode");
  const axisColor = isLight ? "#4b5563" : "#a0aec0";
  const gridLineColor = isLight ? "rgba(8, 145, 178, 0.05)" : "rgba(255, 255, 255, 0.05)";
  const labelColor = isLight ? "#0f172a" : "#ffffff";

  // Chart Layout Bounds
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 20;
  const paddingBottom = 35;
  
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Draw Grid Lines & Y Axis Labels
  ctx.lineWidth = 1;
  ctx.strokeStyle = gridLineColor;
  ctx.fillStyle = axisColor;
  ctx.font = "10px Inter";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  const yTicks = 5;
  for (let i = 0; i <= yTicks; i++) {
    const val = (100 / yTicks) * i;
    const y = paddingTop + chartHeight - (chartHeight * (i / yTicks));
    
    // Draw horizontal grid line
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(width - paddingRight, y);
    ctx.stroke();

    // Draw Y label
    ctx.fillStyle = axisColor;
    ctx.fillText(val + "%", paddingLeft - 8, y);
  }

  // Draw X Axis
  ctx.strokeStyle = axisColor;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop + chartHeight);
  ctx.lineTo(width - paddingRight, paddingTop + chartHeight);
  ctx.stroke();

  // Draw Columns
  const totalGates = STATE.gates.length;
  const colSpacing = chartWidth / totalGates;
  const barWidth = 14;

  STATE.gates.forEach((gate, idx) => {
    const x = paddingLeft + (colSpacing * idx) + (colSpacing / 2);
    
    // Calculate current visitor load percentage height
    const loadHeight = chartHeight * (gate.crowdPercentage / 100);
    const capHeight = chartHeight * 0.95; // capacity bar reference is drawn at 95% height

    // X axis labels (Gate names)
    ctx.fillStyle = labelColor;
    ctx.font = "bold 11px Outfit";
    ctx.textAlign = "center";
    ctx.fillText(gate.id.split(" ")[1], x, paddingTop + chartHeight + 15);

    // 1. Draw Capacity Target Bar (Translucent background pillar)
    ctx.fillStyle = isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.08)";
    ctx.fillRect(x - barWidth - 2, paddingTop + chartHeight - capHeight, barWidth, capHeight);

    // 2. Draw Live Crowd Bar
    let fillGrad = ctx.createLinearGradient(0, paddingTop + chartHeight - loadHeight, 0, paddingTop + chartHeight);
    if (gate.riskLevel === "High") {
      fillGrad.addColorStop(0, "#ef4444");
      fillGrad.addColorStop(1, "#991b1b");
    } else if (gate.riskLevel === "Medium") {
      fillGrad.addColorStop(0, "#f59e0b");
      fillGrad.addColorStop(1, "#b45309");
    } else {
      fillGrad.addColorStop(0, "var(--accent-cyan)");
      fillGrad.addColorStop(1, "var(--accent-fifa)");
    }
    
    ctx.fillStyle = fillGrad;
    ctx.fillRect(x + 2, paddingTop + chartHeight - loadHeight, barWidth, loadHeight);

    // Draw value text above the load bar
    ctx.fillStyle = labelColor;
    ctx.font = "bold 10px Inter";
    ctx.fillText(gate.crowdPercentage + "%", x + 2 + (barWidth/2), paddingTop + chartHeight - loadHeight - 6);
  });
}

function drawRiskTrendChart() {
  const chartData = getCanvasContextAndScale("chart-risk-trend");
  if (!chartData) return;

  const { ctx, width, height } = chartData;

  ctx.clearRect(0, 0, width, height);

  const isLight = document.body.classList.contains("light-mode");
  const axisColor = isLight ? "#4b5563" : "#a0aec0";
  const gridLineColor = isLight ? "rgba(8, 145, 178, 0.05)" : "rgba(255, 255, 255, 0.05)";
  const labelColor = isLight ? "#0f172a" : "#ffffff";

  const paddingLeft = 35;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 35;
  
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Grid Lines & Y ticks
  ctx.strokeStyle = gridLineColor;
  ctx.lineWidth = 1;
  ctx.font = "10px Inter";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const val = Math.round((100 / ticks) * i);
    const y = paddingTop + chartHeight - (chartHeight * (i / ticks));
    
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(width - paddingRight, y);
    ctx.stroke();

    ctx.fillStyle = axisColor;
    ctx.fillText(val + "%", paddingLeft - 8, y);
  }

  // Draw X axis label coordinates
  ctx.fillStyle = axisColor;
  ctx.textAlign = "center";
  const labelsCount = 5;
  for (let i = 0; i < labelsCount; i++) {
    const x = paddingLeft + (chartWidth * (i / (labelsCount - 1)));
    ctx.fillText("T-" + (labelsCount - 1 - i), x, paddingTop + chartHeight + 15);
  }

  // Plot trend lines for each active gate
  const colors = ["#0891b2", "#db2777", "#10b981", "#d97706", "#6366f1"];

  STATE.gates.forEach((gate, idx) => {
    const trend = gate.riskTrend || [50, 50, 50, 50, 50];
    const lineColor = colors[idx % colors.length];

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    trend.forEach((pct, tIdx) => {
      const x = paddingLeft + (chartWidth * (tIdx / (trend.length - 1)));
      const y = paddingTop + chartHeight - (chartHeight * (pct / 100));

      if (tIdx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw coordinate dots
    trend.forEach((pct, tIdx) => {
      const x = paddingLeft + (chartWidth * (tIdx / (trend.length - 1)));
      const y = paddingTop + chartHeight - (chartHeight * (pct / 100));

      ctx.fillStyle = lineColor;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Border glow ring on dot
      ctx.strokeStyle = isLight ? "#ffffff" : "#08071a";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.stroke();
    });
  });

  // Draw tiny legend
  ctx.textAlign = "right";
  ctx.font = "bold 9px Outfit";
  
  let legendX = width - paddingRight;
  STATE.gates.forEach((gate, idx) => {
    const color = colors[idx % colors.length];
    const gateId = gate.id.split(" ")[1];

    ctx.fillStyle = color;
    ctx.fillRect(legendX - 45, paddingTop - 12, 6, 6);

    ctx.fillStyle = labelColor;
    ctx.fillText(gateId, legendX, paddingTop - 9);
    legendX -= 55;
  });
}

// ==========================================================================
// 18. DYNAMIC FLOATING TOASTS NOTIFICATION ENGINE (PUSH ALERTS SIMULATION)
// ==========================================================================
function showToastNotification(type, title, desc) {
  const container = document.getElementById("toast-wrapper");
  if (!container) return;

  const card = document.createElement("div");
  card.className = `toast-message-card toast-${type}`;

  // SVG icon paths mapping
  let iconSvg = "";
  if (type === "success") {
    iconSvg = '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
  } else if (type === "warning") {
    iconSvg = '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>';
  } else { // danger / emergency
    iconSvg = '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>';
  }

  card.innerHTML = `
    <div class="toast-status-icon">
      ${iconSvg}
    </div>
    <div class="toast-text-body">
      <span class="toast-title-txt">${title}</span>
      <span class="toast-desc-txt">${desc}</span>
    </div>
    <button class="toast-close-btn" aria-label="Close Alert">×</button>
  `;

  container.appendChild(card);

  // Close button click listener
  card.querySelector(".toast-close-btn").addEventListener("click", () => {
    card.classList.add("fade-out");
    setTimeout(() => { card.remove(); }, 300);
  });

  // Self dismiss after 4 seconds
  setTimeout(() => {
    if (card.parentNode) {
      card.classList.add("fade-out");
      setTimeout(() => { card.remove(); }, 300);
    }
  }, 4000);
}

// ==========================================================================
// 19. DYNAMIC SCRIPT LOADERS & EXTERNAL INTEGRATIONS (MOCKED/REAL DETECTOR)
// ==========================================================================
function loadGoogleMapsScript(apiKey) {
  if (window.google && window.google.maps) return;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry&callback=initActualGoogleMap`;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

function loadFirebaseScripts(configStr) {
  if (window.firebase) return;
  try {
    const config = JSON.parse(configStr);
    
    // Load Firebase Core App SDK
    const scriptApp = document.createElement("script");
    scriptApp.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js";
    scriptApp.onload = () => {
      // Load Firestore SDK
      const scriptDb = document.createElement("script");
      scriptDb.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js";
      scriptDb.onload = () => {
        initializeFirebaseFirestore(config);
      };
      document.head.appendChild(scriptDb);
    };
    document.head.appendChild(scriptApp);
  } catch (err) {
    console.error("Invalid Firebase Config JSON string. Firestore not started.", err);
  }
}

// ==========================================================================
// 20. ACTUAL GOOGLE MAPS ROUTER WITH GEOLOCATION
// ==========================================================================
let actualMap = null;
let directionsService = null;
let directionsRenderer = null;

function initActualGoogleMap() {
  const mapDiv = document.getElementById("map-element");
  const canvas = document.getElementById("maps-renderer-canvas");
  if (!mapDiv || !canvas) return;

  mapDiv.style.display = "block";
  canvas.style.display = "none";

  const metlifeCoords = { lat: 40.8136, lng: -74.0744 };
  actualMap = new google.maps.Map(mapDiv, {
    center: metlifeCoords,
    zoom: 13,
    styles: getGoogleMapThemeStyles()
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer({
    map: actualMap,
    panel: null
  });

  // Calculate default transit route on load
  calculateActualRoute("TRANSIT");
  showToastNotification("success", "Google Maps Initialized", "Rendering actual satellite directions based on geolocation.");
}

function calculateActualRoute(travelMode) {
  if (!directionsService || !directionsRenderer) return;

  const metlifeCoords = { lat: 40.8136, lng: -74.0744 };

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const origin = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        requestRoute(origin, metlifeCoords, travelMode);
      },
      (error) => {
        console.warn("Geolocation failed. Defaulting to Secaucus Junction.", error);
        const defaultOrigin = { lat: 40.7895, lng: -74.0562 }; // Secaucus Junction
        requestRoute(defaultOrigin, metlifeCoords, travelMode);
      }
    );
  } else {
    const defaultOrigin = { lat: 40.7895, lng: -74.0562 };
    requestRoute(defaultOrigin, metlifeCoords, travelMode);
  }
}

function requestRoute(origin, destination, travelMode) {
  directionsService.route(
    {
      origin: origin,
      destination: destination,
      travelMode: google.maps.TravelMode[travelMode] || google.maps.TravelMode.TRANSIT
    },
    (response, status) => {
      if (status === "OK") {
        directionsRenderer.setDirections(response);
        const route = response.routes[0].legs[0];
        const detailsText = `Actual route found! Distance: ${route.distance.text}, Duration: ${route.duration.text} from your location.`;
        document.getElementById("map-route-details-txt").textContent = detailsText;
      } else {
        document.getElementById("map-route-details-txt").textContent = `Could not calculate route via Google Maps: ${status}.`;
      }
    }
  );
}

function getGoogleMapThemeStyles() {
  const theme = STATE.settings.theme;
  if (theme === "light") {
    return []; // Default bright map styles
  }
  // Dark mode vector configurations
  return [
    { elementType: "geometry", stylers: [{ color: "#111028" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#111028" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#8b5cf6" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#fb7185" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#38bdf8" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#1e1b4b" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#201e40" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#4c1d95" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0c2847" }] }
  ];
}

// ==========================================================================
// 21. FIREBASE FIRESTORE CLOUD DATABASE SYNCHRONIZER
// ==========================================================================
let firestoreDb = null;

function initializeFirebaseFirestore(config) {
  try {
    if (firebase.apps.length === 0) {
      firebase.initializeApp(config);
    }
    firestoreDb = firebase.firestore();
    showToastNotification("success", "Firebase Active", "Connected to Cloud Firestore.");

    // Real-time synchronization: listen to cloud updates
    firestoreDb.collection("stadiumState").doc("gatesData").onSnapshot(doc => {
      if (doc.exists && STATE.stadium.emergencyState !== "Active") {
        const data = doc.data();
        if (data.gates) {
          // Merge values from Firestore (ignore if local values are newer)
          STATE.gates = data.gates;
          refreshDashboardDisplay();
          drawAllCanvasCharts();
        }
      }
    }, err => {
      console.warn("Firestore sync disabled or collection permissions missing.", err);
    });
  } catch (err) {
    console.error("Firebase initialization failed.", err);
  }
}

function syncGatesToFirestore() {
  if (firestoreDb && STATE.stadium.emergencyState !== "Active") {
    firestoreDb.collection("stadiumState").doc("gatesData").set({
      gates: STATE.gates,
      lastUpdated: new Date().toISOString()
    }).catch(err => console.warn("Firestore sync error: ", err));
  }
}

function syncIncidentToFirestore(incident) {
  if (firestoreDb) {
    firestoreDb.collection("incidents").add(incident)
      .then(() => console.log("Incident uploaded to Firestore"))
      .catch(err => console.error("Firestore incident save error: ", err));
  }
}

// ==========================================================================
// 22. REAL GEMINI REST API INTEGRATION
// ==========================================================================
async function fetchGeminiAPIResponse(apiKey, query) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const context = `You are the Volunteer Copilot AI for FIFA World Cup 2026 at MetLife Stadium.
Current Stadium Info:
- Visitors: ${STATE.stadium.currentVisitors} / ${STATE.stadium.capacity}
- Online Volunteers: ${STATE.stadium.onlineVolunteers}
- Match score: ${STATE.stadium.match} - Score: ${STATE.stadium.score}
- Weather: ${STATE.stadium.weather.temperature}C, ${STATE.stadium.weather.condition}
- Emergency State: ${STATE.stadium.emergencyState}
Gate Statuses:
${STATE.gates.map(g => `- ${g.name}: Load ${g.crowdPercentage}%, Wait time ${g.waitingTime}m, Risk ${g.riskLevel}`).join("\n")}

Respond to the volunteer's question: "${query}"
You MUST return your response as a valid, parsable JSON block matching EXACTLY this JSON structure:
{
  "title": "Short scenario summary",
  "riskLevel": "Low/Medium/High",
  "reasoning": "Reasoning analysis briefly in 2 sentences",
  "action": "Immediate recommended instruction",
  "lift": "Expected operational impact",
  "alternative": "Alternative action if primary block",
  "confidence": "e.g. 95%"
}`;

  const payload = {
    contents: [{
      parts: [{
        text: context
      }]
    }]
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) throw new Error(`Gemini API call failed with status: ${response.status}`);
  const json = await response.json();
  const rawText = json.candidates[0].content.parts[0].text;
  
  // Clean JSON block format (remove markdown tags if generated by Gemini)
  const cleanJsonText = rawText.substring(rawText.indexOf("{"), rawText.lastIndexOf("}") + 1);
  return JSON.parse(cleanJsonText);
}
