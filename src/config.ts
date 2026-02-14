export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "d181dba0-ce85-40ed-8104-c3c05a3edecf",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "#contact", 
    paymentLink: "#pricing", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            title: "Asistente Legal",
            subtitle: "Lic. Ciro Gonzáles",
            footerText: "Abogado Laboral León",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0936a]", 
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "Hola, soy el asistente del Lic. Ciro. ¿Te despidieron injustificadamente? Puedo ayudarte a evaluar tu caso ahora mismo.",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Intenta de nuevo.",
            fallback: "No entendí eso.",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+524775625405"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};