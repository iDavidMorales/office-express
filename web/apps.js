/*
 * Catálogo editable de Office Express.
 * Para agregar enlaces, agrega el mismo objeto a este respaldo y a apps.json:
 * id, section, name, desc, url, color e icon. Cada section crea un grupo.
 * Iconos disponibles: doc, sheet, slide, drive, mail, calendar, meet, form,
 * keep, muse, design, scissors y link.
 */
window.OFFICE_APPS = [
  { id: 'docs', section: 'Google Workspace', name: 'Documentos', desc: 'Escribe y edita documentos', url: 'https://docs.google.com/document/u/0/', color: '#0e7490', icon: 'doc' },
  { id: 'sheets', section: 'Google Workspace', name: 'Hojas de cálculo', desc: 'Tablas y cálculos', url: 'https://sheets.google.com/', color: '#0f766e', icon: 'sheet' },
  { id: 'slides', section: 'Google Workspace', name: 'Presentaciones', desc: 'Diapositivas', url: 'https://slides.google.com/', color: '#155e75', icon: 'slide' },
  { id: 'drive', section: 'Google Workspace', name: 'Drive', desc: 'Tus archivos en la nube', url: 'https://drive.google.com/', color: '#0b3d5c', icon: 'drive' },
  { id: 'gmail', section: 'Google Workspace', name: 'Gmail', desc: 'Tu correo', url: 'https://mail.google.com/', color: '#b45309', icon: 'mail' },
  { id: 'calendar', section: 'Google Workspace', name: 'Calendar', desc: 'Agenda y recordatorios', url: 'https://calendar.google.com/', color: '#1d4ed8', icon: 'calendar' },
  { id: 'meet', section: 'Google Workspace', name: 'Meet', desc: 'Videollamadas', url: 'https://meet.google.com/', color: '#047857', icon: 'meet' },
  { id: 'forms', section: 'Google Workspace', name: 'Formularios', desc: 'Encuestas y formularios', url: 'https://forms.google.com/', color: '#6d28d9', icon: 'form' },
  { id: 'keep', section: 'Google Workspace', name: 'Keep', desc: 'Notas rápidas', url: 'https://keep.google.com/', color: '#a16207', icon: 'keep' },
  { id: 'muse-api-team', section: 'Herramientas', name: 'Muse API Team', desc: 'Conecta tu IA al baúl', url: 'https://muse-api-team.vercel.app/', color: '#0f6b70', icon: 'muse' },
  { id: 'canva', section: 'Creatividad', name: 'Canva', desc: 'Diseña presentaciones y contenido', url: 'https://www.canva.com/', color: '#7d2ae8', icon: 'design' },
  { id: 'capcut', section: 'Creatividad', name: 'CapCut Web', desc: 'Edita videos en línea', url: 'https://www.capcut.com/editor', color: '#171717', icon: 'scissors' },
  { id: 'outlook', section: 'Microsoft 365', name: 'Outlook', desc: 'Correo, calendario y contactos', url: 'https://outlook.office.com/mail/', color: '#1769aa', icon: 'mail' },
  { id: 'microsoft-365', section: 'Microsoft 365', name: 'Microsoft 365', desc: 'Abre Word, Excel y PowerPoint', url: 'https://www.microsoft365.com/', color: '#d14a27', icon: 'doc' },
  { id: 'facebook', section: 'Redes sociales', name: 'Facebook', desc: 'Publicaciones y comunidades', url: 'https://www.facebook.com/', color: '#1877f2', icon: 'link', icon_url: 'icons/facebook.svg' },
  { id: 'instagram', section: 'Redes sociales', name: 'Instagram', desc: 'Fotos, reels e historias', url: 'https://www.instagram.com/', color: '#c13584', icon: 'link', icon_url: 'icons/instagram.svg' },
  { id: 'youtube', section: 'Redes sociales', name: 'YouTube', desc: 'Videos y transmisiones', url: 'https://www.youtube.com/', color: '#ff0033', icon: 'link', icon_url: 'icons/youtube.svg' },
  { id: 'tiktok', section: 'Redes sociales', name: 'TikTok', desc: 'Videos cortos y tendencias', url: 'https://www.tiktok.com/', color: '#161823', icon: 'link', icon_url: 'icons/tiktok.svg' },
  { id: 'linkedin', section: 'Redes sociales', name: 'LinkedIn', desc: 'Red profesional', url: 'https://www.linkedin.com/', color: '#0a66c2', icon: 'link', icon_url: 'icons/linkedin.svg' },
  { id: 'x-social', section: 'Redes sociales', name: 'X', desc: 'Noticias y conversaciones', url: 'https://x.com/', color: '#111111', icon: 'link', icon_url: 'icons/x.svg' },
  { id: 'meta-business-suite', section: 'Marketing y análisis', name: 'Meta Business Suite', desc: 'Administra Facebook e Instagram', url: 'https://business.facebook.com/latest/home', color: '#0866ff', icon: 'link', icon_url: 'icons/meta-business.svg' },
  { id: 'google-analytics', section: 'Marketing y análisis', name: 'Google Analytics', desc: 'Métricas de sitios y apps', url: 'https://analytics.google.com/analytics/web/', color: '#f9ab00', icon: 'link', icon_url: 'icons/analytics.svg' },
  { id: 'stripe', section: 'Pagos', name: 'Stripe Dashboard', desc: 'Administra cobros y pagos', url: 'https://dashboard.stripe.com/', color: '#635bff', icon: 'link', icon_url: 'icons/stripe.svg' },
  { id: 'mercado-pago', section: 'Pagos', name: 'Mercado Pago', desc: 'Cuenta, cobros y movimientos', url: 'https://www.mercadopago.com.mx/', color: '#009ee3', icon: 'link', icon_url: 'icons/mercado-pago.svg' },
  { id: 'paypal', section: 'Pagos', name: 'PayPal', desc: 'Cuenta y movimientos', url: 'https://www.paypal.com/signin', color: '#003087', icon: 'link', icon_url: 'icons/paypal.svg' },
  { id: 'routicket-play', section: 'Routicket', name: 'Routicket Play', desc: 'Películas, música y entretenimiento', url: 'https://routicket-play-app.xupplier.workers.dev/', color: '#12a6a6', icon: 'link' },
  { id: 'urbanatv', section: 'Routicket', name: 'UrbanaTV', desc: 'Noticias, cultura y contenido urbano', url: 'https://urbanatv.vercel.app/', color: '#d5ff36', icon: 'link' },
  { id: 'innovision-tv', section: 'Routicket', name: 'Innovision TV', desc: 'Producciones originales y moods', url: 'https://innovision-tv.vercel.app/', color: '#7637d5', icon: 'link' },
  { id: 'routicket-places', section: 'Routicket', name: 'Lugares Routicket', desc: 'Explora lugares, tiendas y rutas', url: 'https://routicket.com/mapa/', color: '#12a6a6', icon: 'link' },
  { id: 'routicket-promotions', section: 'Routicket', name: 'Promociones Routicket', desc: 'Cupones y promociones disponibles', url: 'https://routicket.com/cuponera/', color: '#f28c28', icon: 'link' },
  { id: 'smallpdf-sign', section: 'Productividad', name: 'Smallpdf · Firmar PDF', desc: 'Firma documentos PDF en línea', url: 'https://smallpdf.com/sign-pdf#r=app', color: '#e5322d', icon: 'link' },
  { id: 'rtk-games', section: 'Juegos', name: 'RTK Games', desc: 'Abre el catálogo de juegos Routicket', url: 'https://rtk-games.vercel.app/', color: '#0e1a2b', icon: 'muse' },
  { id: 'formydog', section: 'Juegos', name: 'Formy Dog', desc: 'Juega Formy Dog', url: 'https://rtk-games.vercel.app/game/08/formydog/', color: '#d88645', icon: 'link', icon_url: 'icons/formydog.svg' },
  { id: 'discord', section: 'Comunicación', name: 'Discord', desc: 'Chats y comunidades', url: 'https://discord.com/app', color: '#5865f2', icon: 'link', icon_url: 'icons/discord.svg' },
  { id: 'claude', section: 'IA y asistentes', name: 'Claude', desc: 'Asistente de Anthropic', url: 'https://claude.ai/new', color: '#d97757', icon: 'link', icon_url: 'icons/claude.svg' },
  { id: 'chatgpt', section: 'IA y asistentes', name: 'ChatGPT', desc: 'Asistente de OpenAI', url: 'https://chatgpt.com/', color: '#10a37f', icon: 'link', icon_url: 'icons/chatgpt.svg' },
  { id: 'telegram-web', section: 'Comunicación', name: 'Telegram Web', desc: 'Mensajes y canales', url: 'https://web.telegram.org/', color: '#229ed9', icon: 'link', icon_url: 'icons/telegram.svg' },
  { id: 'whatsapp-web', section: 'Comunicación', name: 'WhatsApp Web', desc: 'Mensajes y llamadas', url: 'https://web.whatsapp.com/', color: '#25d366', icon: 'link', icon_url: 'icons/whatsapp.svg' },
  { id: 'mega', section: 'Almacenamiento', name: 'MEGA', desc: 'Almacenamiento cifrado en la nube', url: 'https://mega.nz/', color: '#d9272e', icon: 'drive' },
  { id: 'dropbox', section: 'Almacenamiento', name: 'Dropbox', desc: 'Archivos y colaboración', url: 'https://www.dropbox.com/', color: '#0061ff', icon: 'drive' }
];
