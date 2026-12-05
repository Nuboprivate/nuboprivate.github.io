// Set webhookUrl to your Formspree / Brevo / Cloudflare Worker URL when deploying live.
const CONFIG = {
  webhookUrl: "https://nubo.fabio-costa-re.workers.dev/api/waitlist",
  kickstarterUrl: "",
};

const TIER_LABELS = {
  en: {
    early69: "Super Early Bird €69 · 50 units",
    kickstarter89: "Kickstarter Edition €89",
    family169: "Family Pack (2×) €169",
  },
  it: {
    early69: "Super Early Bird 69 € · 50 pezzi",
    kickstarter89: "Kickstarter Edition 89 €",
    family169: "Family Pack (2×) 169 €",
  },
};

const I18N = {
  en: {
    doc_title: "Nubo — Home Photo Cloud With Zero Subscriptions | From €69",
    doc_desc: "Back up your phone photos automatically over home Wi-Fi using a hidden microSD card, USB drive, or SSD you already own. Zero monthly fees.",
    top_bar: "Kickstarter Pre-Launch · Launching April 2027 (EU & UK shipping Sep 2027) · 50 Super Early Bird units at €69",
    nav_how: "How it works",
    nav_video: "Video",
    nav_features: "Features",
    nav_compare: "3-Year Savings",
    nav_rewards: "Rewards",
    nav_faq: "FAQ",
    nav_cta: "Reserve €69",
    hero_badge: "Private Home Cloud · 100% Local-First",
    hero_title: "Stop paying monthly rent for your own memories.",
    hero_sub: "Nubo ships without built-in storage: just add your own hidden microSD card, USB drive, or SSD. Back up photos automatically over home Wi-Fi — silent, private, and €0/month forever.",
    form_kicker: "Kickstarter Day-1 Alert (April 2027)",
    tier_pill_default: "Super Early Bird €69 · 50 units",
    form_placeholder: "Enter your email for launch alert...",
    form_cta: "Notify me on launch",
    form_sending: "Saving...",
    form_error: "Could not save right now — please try again in a moment.",
    gdpr_label: "I agree to receive Nubo launch updates (1-click unsubscribe anytime).",
    privacy_link: "Privacy Notice (GDPR)",
    priv_title: "Privacy Notice (EU GDPR)",
    priv_p1: "This pre-launch waitlist collects your email address and optional storage/tier preference solely to send launch updates for Nubo (campaign planned for April 2027).",
    priv_p2: "Legal basis: your explicit consent (Art. 6(1)(a) GDPR). No payment data is collected on this page.",
    priv_p3: "We never sell or rent your email to third parties. Every message includes an immediate unsubscribe option, or you can request deletion anytime.",
    priv_p4: "Data is retained only until campaign completion or earlier withdrawal of consent.",
    priv_close: "Close",
    survey_label: "Storage not included — which drive will you add?",
    chip_microsd: "Flush microSD card",
    chip_usb: "USB flash drive",
    chip_ssd: "Portable USB SSD",
    chip_unsure: "Decide later",
    success_title: "You're on the Day-1 launch list",
    success_desc: "We'll email you once before Kickstarter opens in April 2027 so you don't miss the 50 Super Early Bird units at €69.",
    success_copy: "Copy page link",
    success_copied: "Link copied!",
    success_edit: "Change email",
    form_note: "No spam, no card needed. Storage (microSD / USB / SSD) is added separately by you.",
    m_size: "Compact for any shelf",
    m_power: "Silent, fanless always-on",
    m_sub: "No cloud fees ever",
    hero_cap_left: "Product design render · Software & Android app live today",
    hero_cap_right: "EU & UK Launch · Sep 2027",
    vid_kicker: "21-Second Preview",
    vid_title: "See how Nubo replaces monthly cloud fees",
    vid_desc: "No server rack, no router setup, and no cloud bills. Watch the full flow from flush microSD to family profiles and one-tap space cleanup.",
    vid_b1: "Automatic Wi-Fi backup when you get home",
    vid_b2: "Private family profiles with personal PIN",
    vid_b3: "€69 once (+ your microSD/USB) vs €360 over 3 years of 2 TB cloud",
    vid_cta: "Reserve €69 tier →",
    vid_play: "Watch 21s Reel",
    vid_caption: "21s · Click to play with sound · Switches EN/IT",
    gallery_kicker: "Designed for living rooms",
    gallery_title: "Fits on any shelf. Holds every memory inside.",
    gallery_desc: "Instead of forcing pricey built-in storage, Nubo stays affordable because you slip in your own hidden microSD card or plug in any USB drive or SSD.",
    g1_title: "Small footprint, zero clutter",
    g1_desc: "At 8 × 8 × 3 cm with soft silicone feet, it blends quietly beside books and plants — no noisy fans or glaring lights.",
    g2_title: "Gigabit RJ45 · microSD · USB 3.0",
    g2_desc: "Plug the included flat Cat6 cable into your router or mesh node, click your microSD flush in back, and use USB 3.0 for fast external SSDs or 2× backup.",
    g3_title: "Plain folders, never locked in",
    g3_desc: "The system lives on internal memory while your photos stay inside clean /photos/YYYY/MM/ folders readable on any PC or Mac.",
    bp_title: "Clean front. Every port neatly tucked in back.",
    bp_pill: "Gigabit RJ45 · USB-C · Flush microSD · USB 3.0",
    bp_c1_t: "Hidden microSD Slot",
    bp_c1_d: "Click your own microSD card flush inside the back panel (up to 1.5 TB) with nothing sticking out.",
    bp_c2_t: "USB 3.0 Type-A + Dust Cap",
    bp_c2_d: "Plug in a fast external SSD or run 1-click 2× backup onto any USB drive; close it with the included silicone cap when free.",
    bp_c3_t: "Silent & Raised on Silicone Feet",
    bp_c3_d: "No fans and no scratching — four soft silicone feet lift the base slightly for quiet passive airflow.",
    bp_c4_t: "Rock-Solid Gigabit Ethernet",
    bp_c4_d: "Connects to your router or mesh node with the included flat Cat6 cable — no Wi-Fi drops behind cabinets, while your phone still syncs wirelessly.",
    how_kicker: "30-Second Ethernet Setup",
    how_title: "Three quiet steps. Then forget about it.",
    how_desc: "Built around local-first reliability — no router port-forwarding and no corporate relay servers.",
    s1_title: "Insert storage, power & Cat6 cable",
    s1_desc: "Click your microSD card flush in back (or plug an SSD into USB 3.0), connect 90° USB-C power, and plug the included flat Cat6 cable into your router or mesh node.",
    s2_title: "Zero-IP auto discovery",
    s2_desc: "Open the Nubo app on your home Wi-Fi: it finds your box automatically via local UDP discovery — never type an IP address again.",
    s3_title: "Auto backup & Free Space",
    s3_desc: "Camera and WhatsApp folders back up to your private family profile, and one tap frees gigabytes safely off your phone.",
    comp_kicker: "Stop the subscription treadmill",
    comp_title: "One purchase instead of endless monthly rent",
    comp_desc: "Compare what keeping 2 TB of family photos costs over time.",
    yr_1: "1 Year",
    yr_3: "3 Years",
    yr_5: "5 Years",
    th_sol: "Solution",
    th_where: "Where photos live",
    th_cost: "Total Cost",
    th_ease: "Setup",
    r_cloud_name: "Google One / iCloud+ (2 TB)",
    r_cloud_where: "External corporate servers",
    r_cloud_ease: "Simple, recurring bill",
    r_nas_name: "Traditional Multi-Bay NAS",
    r_nas_where: "Noisy box at home",
    r_nas_cost: "€250–450 + drives",
    r_nas_ease: "Complex networking",
    r_nv_early: "Nubo (Super Early Bird)",
    r_nv_where: "100% private in your home",
    r_nv_early_cost: "€69 once (+ your microSD/USB)",
    r_nv_ease: "Ready in 30 seconds",
    r_nv_std: "Nubo (Kickstarter Edition)",
    r_nv_where2: "100% private in your home",
    r_nv_std_cost: "€89 once (+ your microSD/USB)",
    r_nv_ease2: "Zero-IP auto setup",
    feat_kicker: "Software Built & Running Today (v1.6)",
    feat_title: "Software crafted around real families",
    feat_desc: "Before manufacturing batch hardware, we built the real server and native Android app first — everything below runs today.",
    f1_t: "Family Profiles & PIN",
    f1_d: "Separate libraries per family member on the same storage, protected by a personal numeric PIN over PBKDF2 hashing.",
    f2_t: "Zero-IP LAN & Wi-Fi Discovery",
    f2_d: "Automatic UDP broadcast and subnet fallback locates your box instantly if your router assigns a new IP.",
    f3_t: "SHA-256 Free Up Space",
    f3_d: "Verifies every file hash live with Nubo before cleanup, keeps your last 30 days on phone by default.",
    f4_t: "Google Takeout .zip Import",
    f4_d: "Escape Google Photos in one click while preserving original capture timestamps from JSON sidecars and albums.",
    f5_t: "100% Local-First + Optional Tunnel",
    f5_d: "Home-Wi-Fi first for zero server overhead; power users can still attach personal Tailscale or WireGuard tunnels.",
    f6_t: "2× Drive Mirror Backup",
    f6_d: "Run your daily vault on flush microSD and plug an external SSD or thumb drive into the USB 3.0 port to duplicate your entire archive in one click.",
    ptab_pin: "Family PIN",
    ptab_sync: "Zero-IP Sync",
    ptab_free: "Free Space",
    p_lan_ok: "● Home Wi-Fi",
    p_prof1_init: "M",
    p_prof1_name: "Mom",
    p_prof2_init: "D",
    p_prof2_name: "Dad",
    p_pin_on: "PIN Lock ✓",
    p_pin_on2: "PIN Lock ✓",
    p_pin_note: "Each profile only sees and verifies its own photos. Guests on your Wi-Fi hit the lock screen.",
    p_disc_lbl: "Auto-discovered LAN",
    p_on: "ON",
    p_on2: "ON",
    p_on3: "ON",
    p_sync_note: "Runs automatically when back on home Wi-Fi with SHA-256 deduplication.",
    p_free_hdr: "Live NAS Verification",
    p_free_sub: "Verified safe on your home drive",
    p_keep30: "Keep last 30 days on phone",
    rew_kicker: "Transparent Tiers",
    rew_title: "Simple pricing. Zero memory included.",
    rew_desc: "Every reward includes the Nubo unit, silicone feet & dust cap, CE/UK power supply, 90° USB-C cable, and flat Cat6 Ethernet cable. Insert your own microSD or USB 3.0 SSD.",
    r1_badge: "Limited · 50 units",
    r1_title: "Super Early Bird",
    r1_meta: "Storage not included · First 48h · EU & UK",
    r1_b1: "1× Nubo Home Cloud",
    r1_b2: "CE Power Supply + 90° USB-C + Flat Cat6 Cable + Feet",
    r1_b3: "Storage not included — add your own microSD, USB, or SSD",
    r1_b4: "Lifetime Nubo OS updates, €0 fees",
    r_btn: "Alert me for €69 tier",
    r2_badge: "Main Kickstarter Tier",
    r2_title: "Kickstarter Edition",
    r2_meta: "Storage not included · Open quantity · EU & UK",
    r2_b1: "1× Nubo Home Cloud",
    r2_b2: "CE Power Supply + 90° USB-C + Flat Cat6 Cable + Feet",
    r2_b3: "Storage not included — add your own microSD, USB, or SSD",
    r2_b4: "Shipping estimated September 2027",
    r2_btn: "Alert me for €89 tier",
    r3_badge: "Save with 2 units · 100 packs",
    r3_title: "Family Pack (2×)",
    r3_meta: "Storage not included · 1 for home + 1 for parents",
    r3_b1: "2× Nubo Home Clouds",
    r3_b2: "2× CE Power Supplies + 90° USB-C + Flat Cat6 Cables + Feet",
    r3_b3: "Storage not included — add your own microSDs, USBs, or SSDs",
    r3_b4: "Shipping estimated September 2027",
    r3_btn: "Alert me for €169 pack",
    rm1_d: "Dec 2026 – Apr 2027",
    rm1_t: "Pre-Launch & Kickstarter",
    rm1_p: "Early waitlist validation, hardware bench testing, and 30-day Kickstarter campaign opening April 2027.",
    rm2_d: "May – Aug 2027",
    rm2_t: "CE EMC Certification & Assembly",
    rm2_p: "Final EU CE EMC compliance (no onboard radio), batch assembly, and quality testing across every unit.",
    rm3_d: "September 2027",
    rm3_t: "EU & UK Delivery",
    rm3_p: "Tracked parcel fulfillment across the European Union and United Kingdom with local power adapters.",
    sp1_k: "Dimensions",
    sp1_v: "8 × 8 × 3 cm Light Oak",
    sp2_k: "Compute / OS",
    sp3_k: "Storage & I/O",
    sp3_v: "Flush microSD + USB 3.0 · Gigabit Ethernet",
    sp4_k: "Mobile Support",
    sp4_v: "Android native · iOS stretch goal",
    faq_kicker: "Straight Answers",
    faq_title: "Frequently Asked Questions",
    q1: "Why does Nubo not include a microSD card or SSD inside?",
    a1: "Keeping photo storage user-supplied avoids flash markups, lets you reuse cards or drives you already own, and keeps your 24-month warranty clean while Nubo OS runs reliably on internal memory.",
    q2: "Does it work outside my house on 4G/5G?",
    a2: "By default Nubo works 100% on your home Wi-Fi so there are zero cloud relay servers and zero monthly subscriptions. Technical users who want remote access can still link their own free personal Tailscale or WireGuard tunnel.",
    q3: "Can guests on my home Wi-Fi see my personal photos?",
    a3: "No. You can create separate family profiles protected by a personal numeric PIN. Anyone visiting your Nubo address without unlocking a PIN only sees the lock screen.",
    q4: "What phones are supported? What about iPhone (iOS)?",
    a4: "The full web gallery, manual uploads, and Google Takeout import work from iPhone, Android, Mac, and PC browsers. Automatic background folder sync runs natively on Android today; a native iOS auto-backup app is planned as a campaign stretch goal.",
    q5: "Is \"Free up space on phone\" safe to use?",
    a5: "Yes. Before suggesting removal, the app checks every synced SHA-256 hash live against your Nubo box, keeps the last 30 days on your phone by default, and always triggers Android's native system delete confirmation.",
    q6: "What happens if my microSD or USB drive wears out?",
    a6: "Your OS lives separately on internal 32 GB eMMC flash, so swapping storage never breaks Nubo. Originals live in plain /photos/YYYY/MM/ folders, our quick guide recommends durable High Endurance microSD cards, and the USB 3.0 Type-A port supports 1-click 2× mirror backup.",
    q7: "Why focus on fast search instead of heavy AI face recognition in v1?",
    a7: "Heavy AI models overheat compact 2 GB boards and slow down imports. Nubo v1 prioritizes instant browsing by date, month, album, favorites, filenames, and Memories while sipping ~2–4 W silently.",
    q8: "Where will the April 2027 Kickstarter batch ship?",
    a8: "Batch 1 focuses on the European Union and United Kingdom (September 2027 delivery, with UK VAT/PSTI compliance signed off before dispatch) so every unit meets local CE EMC standards and ships with the right power plug.",
    q9: "Why does the Nubo box connect via Ethernet instead of Wi-Fi? Does my phone still sync wirelessly?",
    a9: "Yes — your phone always backs up wirelessly over your existing home Wi-Fi. Plugging the Nubo box itself into your router or mesh node with the included flat Cat6 Gigabit cable prevents Wi-Fi drops behind cabinets, eliminates hotspot setup friction, delivers full USB 3.0 speed, and keeps hardware radio-free for simpler CE EMC certification.",
    close_title: "Your family's memories deserve a home — not a monthly bill.",
    close_desc: "Join the pre-launch list before April 2027 to get first access to the 50 Super Early Bird units at €69.",
    close_btn: "Get €69 launch alert →",
    footer_copy: "Nubo · Local-First Home Cloud · Dec 2026–Apr 2027 Campaign · EU & UK Sep 2027",
  },
  it: {
    doc_title: "Nubo — Cloud domestico per le tue foto, zero abbonamenti | Da 69 €",
    doc_desc: "Salva automaticamente le foto sul Wi-Fi di casa con la tua microSD a scomparsa, chiavetta USB o SSD. Zero canoni mensili.",
    top_bar: "Pre-Lancio Kickstarter · Campagna Aprile 2027 (consegna UE & UK Settembre 2027) · 50 Super Early Bird a 69 €",
    nav_how: "Come funziona",
    nav_video: "Video",
    nav_features: "Funzioni",
    nav_compare: "Risparmio",
    nav_rewards: "Reward",
    nav_faq: "FAQ",
    nav_cta: "Avvisami a 69 €",
    hero_badge: "Cloud domestico privato · 100% Local-First",
    hero_title: "Smetti di pagare l'affitto mensile sui tuoi ricordi.",
    hero_sub: "Nubo arriva senza memoria inclusa: aggiungi tu la tua microSD a scomparsa, chiavetta USB o SSD. Rientri sul Wi-Fi di casa e salva tutto in automatico — privato, silenzioso, 0 €/mese per sempre.",
    form_kicker: "Avviso Giorno 1 su Kickstarter (Aprile 2027)",
    tier_pill_default: "Super Early Bird 69 € · 50 pezzi",
    form_placeholder: "La tua email per l'avviso di lancio...",
    form_cta: "Avvisami al lancio",
    form_sending: "Invio...",
    form_error: "Salvataggio non riuscito — riprova tra un attimo.",
    gdpr_label: "Acconsento a ricevere aggiornamenti sul lancio di Nubo (disiscrizione in 1 clic).",
    privacy_link: "Informativa Privacy (GDPR)",
    priv_title: "Informativa Privacy (GDPR UE)",
    priv_p1: "Questa lista d'attesa raccoglie la tua email e le preferenze opzionali su memoria/tier esclusivamente per inviarti gli aggiornamenti sul lancio di Nubo (campagna prevista per aprile 2027).",
    priv_p2: "Base giuridica: il tuo consenso esplicito (Art. 6(1)(a) GDPR). Nessun dato di pagamento viene raccolto su questa pagina.",
    priv_p3: "Non vendiamo né cediamo la tua email a terzi. Ogni comunicazione permette la cancellazione immediata e puoi chiederne la rimozione in qualsiasi momento.",
    priv_p4: "I dati sono conservati fino alla conclusione della campagna o alla revoca del consenso.",
    priv_close: "Chiudi",
    survey_label: "Memoria non inclusa — quale memoria aggiungerai?",
    chip_microsd: "microSD a scomparsa",
    chip_usb: "Chiavetta USB",
    chip_ssd: "SSD portatile USB",
    chip_unsure: "Decido dopo",
    success_title: "Sei in lista per il Giorno 1",
    success_desc: "Ti invieremo una sola email all'apertura su Kickstarter ad aprile 2027 per accedere subito ai 50 Super Early Bird a 69 €.",
    success_copy: "Copia link pagina",
    success_copied: "Link copiato!",
    success_edit: "Cambia email",
    form_note: "Zero spam, nessuna carta richiesta. La memoria (microSD / USB / SSD) va aggiunta a parte.",
    m_size: "Compatto da salotto",
    m_power: "Silenzioso, senza ventole",
    m_sub: "Nessun abbonamento",
    hero_cap_left: "Render del design · Server e app Android già funzionanti",
    hero_cap_right: "Spedizione UE & UK · Set 2027",
    vid_kicker: "Anteprima in 21 secondi",
    vid_title: "Guarda come Nubo sostituisce gli abbonamenti",
    vid_desc: "Nessun NAS rumoroso, nessuna configurazione di rete, nessun canone. Guarda il flusso completo dalla microSD ai profili famiglia fino a Libera Spazio.",
    vid_b1: "Backup automatico appena rientri sul Wi-Fi di casa",
    vid_b2: "Profili famiglia separati con PIN personale",
    vid_b3: "69 € una volta (+ tua microSD/USB) contro 360 € in 3 anni di cloud 2 TB",
    vid_cta: "Blocca l'avviso a 69 € →",
    vid_play: "Guarda il Reel (21s)",
    vid_caption: "21s · Clicca per avviare con audio · Cambia in EN/IT",
    gallery_kicker: "Pensato per il salotto",
    gallery_title: "Sta su qualsiasi mensola. Custodisce i tuoi ricordi.",
    gallery_desc: "Invece di obbligarti a pagare memorie integrate sovrapprezzate, Nubo resta accessibile perché inserisci la tua microSD a scomparsa o colleghi qualsiasi USB/SSD.",
    g1_title: "Piccolo e ordinato",
    g1_desc: "Con i suoi 8 × 8 × 3 cm e i piedini in silicone si mimetizza tra libri e piante, senza ventole rumorose o luci fastidiose.",
    g2_title: "Gigabit RJ45 · microSD · USB 3.0",
    g2_desc: "Colleghi il cavo Cat6 piatto incluso al router o al nodo mesh, infili la microSD a filo sul retro e usi la USB 3.0 per SSD veloci o copia 2×.",
    g3_title: "Cartelle normali, mai bloccato",
    g3_desc: "Il sistema gira su memoria interna separata mentre le foto restano in normali cartelle /photos/YYYY/MM/ leggibili su qualsiasi PC o Mac.",
    bp_title: "Fronte pulito. Tutte le porte ordinate sul retro.",
    bp_pill: "Gigabit RJ45 · USB-C · microSD a scomparsa · USB 3.0",
    bp_c1_t: "Slot microSD a scomparsa",
    bp_c1_d: "Inserisci la tua microSD a filo sul pannello posteriore (fino a 1,5 TB) senza chiavette sporgenti.",
    bp_c2_t: "USB 3.0 Type-A + Tappino",
    bp_c2_d: "Collega un SSD portatile ad alta velocità o duplica tutto in un clic; quando resta libera chiudila con il tappino in silicone incluso.",
    bp_c3_t: "Silenzioso e rialzato su piedini",
    bp_c3_d: "Nessuna ventola e zero graffi: quattro piedini in silicone sollevano leggermente il box per il ricambio d'aria.",
    bp_c4_t: "Ethernet Gigabit affidabile",
    bp_c4_d: "Si collega al router o nodo mesh con il cavo Cat6 piatto incluso: zero cadute dietro mobili o TV, mentre il telefono carica comunque senza fili.",
    how_kicker: "Setup Ethernet in 30 secondi",
    how_title: "Tre gesti semplici. Poi te ne dimentichi.",
    how_desc: "Progettato per lavorare in rete locale con affidabilità totale — zero port-forwarding sul router e zero server esterni.",
    s1_title: "Inserisci memoria, corrente e Cat6",
    s1_desc: "Inserisci la microSD a filo sul retro (o collega un SSD alla USB 3.0), attacca USB-C a 90° e collega il cavo Cat6 piatto incluso al router o nodo mesh.",
    s2_title: "Rilevamento automatico Zero-IP",
    s2_desc: "Apri l'app Nubo sul Wi-Fi di casa: trova il dispositivo da sola sulla rete locale via UDP — addio indirizzi IP da digitare.",
    s3_title: "Backup auto & Libera spazio",
    s3_desc: "Camera e WhatsApp si salvano sul tuo profilo protetto e un tocco libera Gigabyte dal telefono dopo verifica live.",
    comp_kicker: "Basta abbonamenti a vita",
    comp_title: "Paghi una volta sola al posto dell'affitto mensile",
    comp_desc: "Confronta il costo reale per custodire 2 TB di foto di famiglia nel tempo.",
    yr_1: "1 Anno",
    yr_3: "3 Anni",
    yr_5: "5 Anni",
    th_sol: "Soluzione",
    th_where: "Dove stanno le foto",
    th_cost: "Costo Totale",
    th_ease: "Configurazione",
    r_cloud_name: "Google One / iCloud+ (2 TB)",
    r_cloud_where: "Server aziendali esterni",
    r_cloud_ease: "Semplice, ma paghi per sempre",
    r_nas_name: "NAS tradizionali a più dischi",
    r_nas_where: "Box rumoroso in casa",
    r_nas_cost: "250–450 € + dischi",
    r_nas_ease: "Reti e porte complesse",
    r_nv_early: "Nubo (Super Early Bird)",
    r_nv_where: "100% private in casa tua",
    r_nv_early_cost: "69 € una volta (+ tua microSD/USB)",
    r_nv_ease: "Pronto in 30 secondi",
    r_nv_std: "Nubo (Kickstarter Edition)",
    r_nv_where2: "100% private in casa tua",
    r_nv_std_cost: "89 € una volta (+ tua microSD/USB)",
    r_nv_ease2: "Scansione Zero-IP automatica",
    feat_kicker: "Software Già Operativo Oggi (v1.6)",
    feat_title: "Software pensato per la famiglia reale",
    feat_desc: "Prima della produzione in serie abbiamo costruito il server reale e l'app Android nativa — tutto ciò che leggi qui sotto gira già oggi.",
    f1_t: "Profili Famiglia & PIN",
    f1_d: "Archivi separati per ogni familiare sulla stessa memoria, protetti con PIN personale cifrato PBKDF2.",
    f2_t: "Scoperta Zero-IP LAN & Wi-Fi",
    f2_d: "Broadcast UDP e scansione intelligente trovano subito il Mini-NAS anche se il router cambia indirizzo IP.",
    f3_t: "Libera Spazio verificato SHA-256",
    f3_d: "Verifica dal vivo gli hash salvati sul box prima di cancellare e protegge di default gli ultimi 30 giorni sul telefono.",
    f4_t: "Import Google Takeout .zip",
    f4_d: "Porti via i tuoi anni di foto da Google Foto in 1 clic mantenendo date originali dai file JSON e nomi degli album.",
    f5_t: "100% Local-First + Tunnel opzionale",
    f5_d: "Di serie lavora solo su Wi-Fi di casa a costo zero; i più esperti possono collegare il proprio Tailscale o WireGuard.",
    f6_t: "Copia di sicurezza 2× su USB 3.0",
    f6_d: "Usi la microSD a scomparsa come archivio quotidiano e colleghi qualsiasi chiavetta o SSD alla porta USB 3.0 per duplicare tutto in un clic.",
    ptab_pin: "Profili & PIN",
    ptab_sync: "Sync Zero-IP",
    ptab_free: "Libera Spazio",
    p_lan_ok: "● Wi-Fi di casa",
    p_prof1_init: "M",
    p_prof1_name: "Mamma",
    p_prof2_init: "P",
    p_prof2_name: "Papà",
    p_pin_on: "PIN attivo ✓",
    p_pin_on2: "PIN attivo ✓",
    p_pin_note: "Ogni profilo vede e verifica solo le proprie foto. Chi si collega al tuo Wi-Fi trova la schermata di blocco.",
    p_disc_lbl: "LAN trovata da sola",
    p_on: "ON",
    p_on2: "ON",
    p_on3: "ON",
    p_sync_note: "Sincronizza al rientro sul Wi-Fi di casa con deduplica SHA-256.",
    p_free_hdr: "Verifica live col Mini-NAS",
    p_free_sub: "File verificati al sicuro sulla chiavetta di casa",
    p_keep30: "Mantieni ultimi 30 giorni sul telefono",
    rew_kicker: "Prezzi Trasparenti",
    rew_title: "Prezzo chiaro. Senza memoria inclusa.",
    rew_desc: "Ogni reward include il box Nubo, piedini in silicone e tappino USB, alimentatore CE/UK, cavo USB-C 90° e cavo Ethernet Cat6 piatto. Inserisci la tua microSD o SSD USB 3.0.",
    r1_badge: "Limitato · 50 pezzi",
    r1_title: "Super Early Bird",
    r1_meta: "Memoria non inclusa · Prime 48h · UE & UK",
    r1_b1: "1× Box Nubo",
    r1_b2: "Alimentatore CE + USB-C 90° + Cavo Cat6 piatto + Piedini",
    r1_b3: "Memoria non inclusa — aggiungi la tua microSD, USB o SSD",
    r1_b4: "Aggiornamenti Nubo a vita, 0 € canoni",
    r_btn: "Avvisami per il tier 69 €",
    r2_badge: "Tier Principale Kickstarter",
    r2_title: "Kickstarter Edition",
    r2_meta: "Memoria non inclusa · Quantità libera · UE & UK",
    r2_b1: "1× Box Nubo",
    r2_b2: "Alimentatore CE + USB-C 90° + Cavo Cat6 piatto + Piedini",
    r2_b3: "Memoria non inclusa — aggiungi la tua microSD, USB o SSD",
    r2_b4: "Spedizione prevista Settembre 2027",
    r2_btn: "Avvisami per il tier 89 €",
    r3_badge: "Risparmia in coppia · 100 pack",
    r3_title: "Family Pack (2×)",
    r3_meta: "Memoria non inclusa · 1 per casa tua + 1 per i genitori",
    r3_b1: "2× Box Nubo",
    r3_b2: "2× Alimentatori CE + USB-C 90° + Cavi Cat6 piatti + Piedini",
    r3_b3: "Memoria non inclusa — aggiungi le tue microSD, USB o SSD",
    r3_b4: "Spedizione prevista Settembre 2027",
    r3_btn: "Avvisami per il pack 169 €",
    rm1_d: "Dic 2026 – Apr 2027",
    rm1_t: "Pre-Lancio & Kickstarter",
    rm1_p: "Raccolta iscritti iniziale, test hardware sul banco e campagna Kickstarter da 30 giorni ad aprile 2027.",
    rm2_d: "Mag – Ago 2027",
    rm2_t: "Certificazione CE EMC & Assemblaggio",
    rm2_p: "Conformità europea CE EMC (nessuna radio a bordo), assemblaggio del lotto e test di qualità su ogni unità.",
    rm3_d: "Settembre 2027",
    rm3_t: "Consegna UE & Regno Unito",
    rm3_p: "Spedizione tracciata in Unione Europea e Regno Unito con alimentatore europeo o UK compatibile.",
    sp1_k: "Dimensioni",
    sp1_v: "8 × 8 × 3 cm Rovere Chiaro",
    sp2_k: "Sistema",
    sp3_k: "Storage & Rete",
    sp3_v: "microSD a scomparsa + USB 3.0 · Ethernet Gigabit",
    sp4_k: "App Mobile",
    sp4_v: "Android pronta · iOS stretch goal",
    faq_kicker: "Trasparenza Totale",
    faq_title: "Domande Frequenti",
    q1: "Perché Nubo non include microSD o chiavetta USB nella scatola?",
    a1: "Evita rincari sulle memorie flash, ti lascia riutilizzare schede o dischi che hai già in casa e mantiene la garanzia 24 mesi sul box mentre il sistema gira su memoria interna dedicata.",
    q2: "Posso accedere alle foto fuori casa in 4G/5G?",
    a2: "Di serie Nubo funziona al 100% sul Wi-Fi di casa così non esistono server intermedi né costi mensili. Chi vuole l'accesso remoto può collegare in autonomia il proprio tunnel gratuito Tailscale o WireGuard.",
    q3: "Se ho ospiti sul Wi-Fi di casa possono vedere le mie foto?",
    a3: "No: puoi creare profili famiglia separati protetti dal tuo PIN numerico personale. Chi apre l'indirizzo senza sbloccare il PIN vede solo la schermata di blocco.",
    q4: "Che telefoni sono supportati? Funziona con iPhone (iOS)?",
    a4: "Galleria web, upload manuale e import Takeout funzionano già su iPhone, Android, Mac e PC. Il backup automatico delle cartelle in background oggi è nativo su Android; l'app iOS automatica è prevista come stretch goal di campagna.",
    q5: "La funzione \"Libera spazio sul telefono\" è sicura?",
    a5: "Sì: l'app verifica dal vivo con il Mini-NAS ogni impronta SHA-256 prima di proporre la pulizia, mantiene di default gli ultimi 30 giorni sul telefono e passa dalla conferma di sistema Android.",
    q6: "Cosa succede se si usura la microSD o si rompe la chiavetta?",
    a6: "Il sistema gira su 32 GB eMMC interna separata, quindi cambiare supporto non blocca mai Nubo. Le foto originali restano in normali cartelle /photos/YYYY/MM/, nella guida consigliamo microSD High Endurance e la porta USB 3.0 supporta la Copia di sicurezza 2× con un clic.",
    q7: "Perché nella v1 niente riconoscimento AI pesante?",
    a7: "I modelli AI pesanti scaldano le schede da 2 GB e rallentano gli import. La v1 sceglie reattività istantanea per date, mesi, album, preferiti, nomi file e Ricordi consumando appena ~2–4 W.",
    q8: "Dove spedite il primo lotto di aprile 2027?",
    a8: "La prima spedizione di settembre 2027 copre Unione Europea e Regno Unito (con adempimenti UK VAT e UK PSTI completati prima dell'invio), certificazione CE EMC e alimentatori dedicati.",
    q9: "Perché il box Nubo si collega via Ethernet anziché in Wi-Fi? Il telefono sincronizza comunque senza fili?",
    a9: "Sì: il telefono carica sempre in wireless appena agganciato al Wi-Fi di casa. Collegare il box fisico al router o nodo mesh tramite il cavo Cat6 Gigabit piatto incluso elimina disconnessioni dietro mobili e TV, toglie la configurazione hotspot iniziale, sblocca piena velocità USB 3.0 e mantiene l'hardware senza radio per una CE EMC più snella.",
    close_title: "I ricordi di famiglia meritano casa tua, non un canone mensile.",
    close_desc: "Iscriviti prima di aprile 2027 per ricevere l'avviso prioritario sui 50 Super Early Bird a 69 €.",
    close_btn: "Ricevi l'avviso per 69 € →",
    footer_copy: "Nubo · Cloud domestico Local-First · Campagna Dic 2026–Apr 2027 · Consegna UE & UK Set 2027",
  },
};

const CLOUD_MONTHLY_EUR = 9.99;

let currentLang = "en";
let selectedYears = 3;
let selectedDrive = "unsure";
let selectedTier = "early69";

function formatEuro(amount, lang) {
  return lang === "it"
    ? `${amount.toFixed(2).replace(".", ",")} €`
    : `€${amount.toFixed(2)}`;
}

function updateCalculator() {
  const cloudTotal = CLOUD_MONTHLY_EUR * 12 * selectedYears;
  const savedEarly = Math.max(0, cloudTotal - 69);
  const cloudEl = document.getElementById("calc-cloud-cost");
  const savEl = document.getElementById("calc-savings");
  if (cloudEl) cloudEl.textContent = formatEuro(cloudTotal, currentLang);
  if (savEl) {
    savEl.textContent =
      currentLang === "it"
        ? `Risparmi ${formatEuro(savedEarly, "it")} in ${selectedYears} ${selectedYears === 1 ? "anno" : "anni"} rispetto a Google One / iCloud+ 2 TB (69 € Super Early Bird + tua microSD/USB).`
        : `You save ${formatEuro(savedEarly, "en")} over ${selectedYears} ${selectedYears === 1 ? "year" : "years"} vs Google One / iCloud+ 2 TB (€69 Super Early Bird + your microSD/USB).`;
  }
}

function updateTierPill() {
  const pill = document.getElementById("selected-tier-pill");
  if (!pill) return;
  const labels = TIER_LABELS[currentLang] || TIER_LABELS.en;
  pill.textContent = labels[selectedTier] || labels.early69;
}

function updateReelLanguage(lang) {
  const video = document.getElementById("nubo-reel-video");
  const playBtn = document.getElementById("reel-play-btn");
  if (!video) return;

  const targetSrc = `./video/nubo_reel_${lang}.mp4`;
  const targetPoster = `./assets/nubo-reel-poster-${lang}.jpg`;
  if (video.getAttribute("src") !== targetSrc) {
    try {
      video.pause();
    } catch (_) {}
    video.controls = false;
    video.setAttribute("poster", targetPoster);
    video.setAttribute("src", targetSrc);
    video.load();
    if (playBtn) playBtn.classList.remove("hidden");
  } else if (video.getAttribute("poster") !== targetPoster) {
    video.setAttribute("poster", targetPoster);
  }
}

function applyLanguage(lang) {
  currentLang = lang === "it" ? "it" : "en";
  localStorage.setItem("nubo_lang", currentLang);
  document.documentElement.lang = currentLang;

  const dict = I18N[currentLang];
  document.title = dict.doc_title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.doc_desc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  updateReelLanguage(currentLang);
  updateTierPill();
  updateCalculator();
}

function switchPhoneTab(tab) {
  ["pin", "sync", "freespace"].forEach((name) => {
    const screen = document.getElementById(`phone-screen-${name}`);
    if (screen) screen.classList.toggle("hidden", name !== tab);
  });
  document.querySelectorAll(".phone-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
  });
}

async function handleWaitlistSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("lead-email");
  const consentEl = document.getElementById("gdpr-consent");
  const submitBtn = document.getElementById("waitlist-submit-btn");
  const errEl = document.getElementById("waitlist-error");
  const email = input ? input.value.trim() : "";
  if (!email || !consentEl || !consentEl.checked) return;

  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }

  const record = {
    email,
    drive: selectedDrive,
    tier: selectedTier,
    lang: currentLang,
    gdprConsent: true,
    referrer: document.referrer || "",
  };

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = I18N[currentLang].form_sending;
  }

  try {
    if (CONFIG.webhookUrl) {
      const res = await fetch(CONFIG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
    }

    localStorage.setItem(
      "nubo_waitlist_lead",
      JSON.stringify({ ...record, savedAt: new Date().toISOString() })
    );
    showWaitlistSuccess(email);
  } catch (_) {
    if (errEl) {
      errEl.textContent = I18N[currentLang].form_error;
      errEl.classList.remove("hidden");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = I18N[currentLang].form_cta;
    }
  }
}

function showWaitlistSuccess(email) {
  const form = document.getElementById("waitlist-form");
  const survey = document.querySelector(".drive-survey");
  const box = document.getElementById("waitlist-success");
  const detail = document.getElementById("waitlist-success-detail");
  if (form) form.classList.add("hidden");
  if (survey) survey.classList.add("hidden");
  if (box) box.classList.remove("hidden");

  if (detail) {
    const tierLabel = (TIER_LABELS[currentLang] || TIER_LABELS.en)[selectedTier] || "";
    detail.textContent =
      currentLang === "it"
        ? `${email} registrata per "${tierLabel}". Ti avviseremo all'apertura di aprile 2027.`
        : `${email} saved for "${tierLabel}". We'll email you once before Kickstarter opens in April 2027.`;
  }
}

function resetWaitlistForm() {
  const form = document.getElementById("waitlist-form");
  const survey = document.querySelector(".drive-survey");
  const box = document.getElementById("waitlist-success");
  const errEl = document.getElementById("waitlist-error");
  if (form) form.classList.remove("hidden");
  if (survey) survey.classList.remove("hidden");
  if (box) box.classList.add("hidden");
  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }
  const input = document.getElementById("lead-email");
  if (input) input.focus();
}

function setPrivacyModalOpen(open) {
  const modal = document.getElementById("privacy-modal");
  if (!modal) return;
  modal.classList.toggle("hidden", !open);
}

function init() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const savedLang = localStorage.getItem("nubo_lang");
  const browserLang = (navigator.language || "").toLowerCase().startsWith("it") ? "it" : "en";
  applyLanguage(urlLang || savedLang || browserLang);

  const reelVideo = document.getElementById("nubo-reel-video");
  const reelPlayBtn = document.getElementById("reel-play-btn");
  if (reelVideo && reelPlayBtn) {
    reelPlayBtn.addEventListener("click", () => {
      reelPlayBtn.classList.add("hidden");
      reelVideo.controls = true;
      reelVideo.play().catch(() => {
        reelPlayBtn.classList.remove("hidden");
        reelVideo.controls = false;
      });
    });
    reelVideo.addEventListener("ended", () => {
      reelVideo.controls = false;
      reelPlayBtn.classList.remove("hidden");
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll(".chip[data-drive]").forEach((chip) => {
    chip.addEventListener("click", () => {
      selectedDrive = chip.getAttribute("data-drive") || "unsure";
      document.querySelectorAll(".chip[data-drive]").forEach((c) => {
        c.classList.toggle("selected", c === chip);
      });
    });
  });

  document.querySelectorAll(".calc-btn[data-years]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedYears = Number(btn.getAttribute("data-years") || 3);
      document.querySelectorAll(".calc-btn[data-years]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      updateCalculator();
    });
  });

  document.querySelectorAll(".phone-tab[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => switchPhoneTab(tab.getAttribute("data-tab")));
  });

  document.querySelectorAll(".select-tier-btn[data-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedTier = btn.getAttribute("data-tier") || "early69";
      updateTierPill();
      resetWaitlistForm();
      const notifyEl = document.getElementById("notify");
      if (notifyEl) notifyEl.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  const form = document.getElementById("waitlist-form");
  if (form) form.addEventListener("submit", handleWaitlistSubmit);

  const editBtn = document.getElementById("edit-email-btn");
  if (editBtn) editBtn.addEventListener("click", resetWaitlistForm);

  const copyBtn = document.getElementById("copy-share-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.textContent = I18N[currentLang].success_copied;
        setTimeout(() => {
          copyBtn.textContent = I18N[currentLang].success_copy;
        }, 2000);
      } catch (_) {}
    });
  }

  document.querySelectorAll("[data-open-privacy]").forEach((btn) => {
    btn.addEventListener("click", () => setPrivacyModalOpen(true));
  });

  const closePrivBtn = document.getElementById("close-privacy-btn");
  if (closePrivBtn) closePrivBtn.addEventListener("click", () => setPrivacyModalOpen(false));

  const ackPrivBtn = document.getElementById("ack-privacy-btn");
  if (ackPrivBtn) ackPrivBtn.addEventListener("click", () => setPrivacyModalOpen(false));

  const privModal = document.getElementById("privacy-modal");
  if (privModal) {
    privModal.addEventListener("click", (e) => {
      if (e.target === privModal) setPrivacyModalOpen(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setPrivacyModalOpen(false);
  });
}

document.addEventListener("DOMContentLoaded", init);
