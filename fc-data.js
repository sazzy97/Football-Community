/* ==========================================================================
   Football Community Lagos — Cloud Data, Analytics, Live Sync & PWA Module
   ========================================================================== */

const DEFAULT_FC_CONFIG = {
  supabaseUrl: 'https://lqkeaotyyfmajabcqhgq.supabase.co',
  supabaseKey: 'sb_publishable_RP1haqnhloKRaq6slQZlLA_XtaEcxx2',
  posthogKey: 'phc_qQH6x8kwgSqAvmzPeozxmS66s8mwCUJ55Q7f4sWp8G6f',
  posthogHost: 'https://us.i.posthog.com',
  resendKey: '',
  emailFrom: 'Football Community <onboarding@resend.dev>'
};

function normalizeSupabaseUrl(url) {
  if (!url) return '';
  const m = url.match(/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);
  if (m) return `https://${m[1]}.supabase.co`;
  return url.replace(/\/+$/, '');
}

function getLiveAppBaseUrl() {
  try {
    if (window.location && window.location.protocol === 'https:' && !window.location.hostname.includes('localhost')) {
      const cleanPath = (window.location.pathname || '').replace(/\/index\.html$/i, '').replace(/\/+$/, '');
      return window.location.origin + cleanPath;
    }
  } catch (e) {}
  return 'https://football-culture.vercel.app';
}

function decodeJwtEmail(token) {
  try {
    if (!token || typeof token !== 'string' || token.split('.').length < 2) return '';
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const jsonPayload = decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(jsonPayload);
    return parsed && parsed.email ? String(parsed.email).trim().toLowerCase() : '';
  } catch (e) {
    return '';
  }
}

const FCData = {
  cfg: { ...DEFAULT_FC_CONFIG },
  db: {
    users: [
      { id: "fa3ea003-0de9-4e2c-b231-6959acf16056", full_name: "Tunde Adeyemi", email_or_phone: "tunde@example.com", location_cluster: "Victoria Island and Ikoyi", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "c1e33a32-a63d-4f45-b541-8939ee18b6f5", full_name: "Amos Abu", email_or_phone: "abuhaymusosaze@gmail.com", location_cluster: "Ikeja", formats: ["5-a-side", "11-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Flexible"] },
      { id: "e2503b28-c724-4d2f-9107-d01f1d18a4da", full_name: "Abu Dulce", email_or_phone: "ogarmaria96@gmail.com", location_cluster: "Lekki and Ajah", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "92df3218-9d8a-4ba0-8301-d001503c52da", full_name: "DIVTEC SPORTS INTERNATIONAL", email_or_phone: "divtecsportsinternational@gmail.com", location_cluster: "Ikeja", formats: ["11-a-side", "9-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekends", "Weekday mornings"] },
      { id: "dd90046b-f9fc-48af-997e-819c2bfd6bce", full_name: "Quyum Adebola Lawal", email_or_phone: "adebolalwl@gmail.com", location_cluster: "Ikeja", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder", "Defender"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "8221c489-fe68-4c66-b3c9-232f257676ff", full_name: "Nana", email_or_phone: "nana@gmail.com", location_cluster: "Lekki and Ajah", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "2f7aafa8-7757-4945-8d20-0d8b91ea7652", full_name: "Temidayooluwa Toriola", email_or_phone: "toriola8@gmail.com", location_cluster: "Ikeja", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "ae471056-c1a4-43b3-8621-8ac88d7d0c26", full_name: "David Obasogie", email_or_phone: "kingdavidobas@gmail.com", location_cluster: "Ikeja", formats: ["11-a-side"], positions: ["Midfielder", "Defender"], experience: "Competitive", availability: ["Weekends"] },
      { id: "e37e7c69-12dc-4244-be3c-816e62981b4b", full_name: "Adeyinka Crystal Adeoye", email_or_phone: "adeoye0017@gmail.com", location_cluster: "Ikeja", formats: ["5-a-side", "7-a-side", "9-a-side", "11-a-side"], positions: ["Midfielder", "Defender", "Forward"], experience: "Competitive", availability: ["Flexible"] },
      { id: "644da05d-f9bd-4f08-a579-f492672dcf38", full_name: "Temitope Owoade", email_or_phone: "owoadetemmy@gmail.com", location_cluster: "Yaba and Surulere", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekday evenings", "Weekends"] },
      { id: "839180ee-e0a8-40d0-82af-aa39fff4907d", full_name: "Reality Football Academy", email_or_phone: "realityfc2016@gmail.com", location_cluster: "Ikeja", formats: ["11-a-side", "9-a-side"], positions: ["Midfielder"], experience: "Intermediate", availability: ["Weekends", "Weekday mornings"] },
      { id: "4f034ce0-d6ad-4499-9067-4e649dc66d0b", full_name: "Gideon Ikhenoba", email_or_phone: "gikhenoba@gmail.com", location_cluster: "Yaba and Surulere", formats: ["5-a-side", "7-a-side"], positions: ["Midfielder", "Forward", "Defender"], experience: "Competitive", availability: ["Weekday evenings", "Weekends"] }
    ],
    bookings: [
      { id: "d05af07a-5325-403b-9802-c5fe05e075a1", booking_ref: "FCP-379343", user_name: "Amos Abu", user_contact: "abuhaymusosaze@gmail.com", venue_name: "Yaba Turf Club", pitch_name: "Pitch 1", format: "5-a-side", booking_date: "Wed 14 Nov", booking_time: "20:00", amount_ngn: 18000, payment_option: "full", status: "confirmed", created_at: "2026-11-16T22:30:21.392868+00:00" }
    ],
    open_games: [
      { id: "d9e6777f-7071-4447-8b86-2f8ff6db7dab", title: "Friendly Match", organiser_name: "Amos Abu", organiser_contact: "abuhaymusosaze@gmail.com", venue_name: "Ikeja Sports Ground", pitch_name: "Main Pitch", match_when: "Sun 29 Nov · 16:00–18:00", format: "11-a-side", players_needed: 11, slots_left: 10, price_ngn: 2500, skill_level: "Intermediate", requires_approval: false, created_at: "2026-11-16T22:35:43.664367+00:00" },
      { id: "62c1d5e3-83da-4173-834e-647c6351a526", title: "Monday Night Football", organiser_name: "Tunde Adeyemi", organiser_contact: "tunde@example.com", venue_name: "Yaba Turf Club", pitch_name: "Pitch 2", match_when: "Mon 23 Nov · 20:00–22:00", format: "5-a-side", players_needed: 12, slots_left: 10, price_ngn: 0, skill_level: "All levels", requires_approval: false, created_at: "2026-11-16T23:03:17.813293+00:00" },
      { id: "b379b318-ac49-41fd-9c36-a1b8ca40b90d", title: "Tuesday Night Football ", organiser_name: "Tunde Adeyemi", organiser_contact: "tunde@example.com", venue_name: "Ikeja Sports Ground", pitch_name: "Main Pitch", match_when: "Tue 17 Nov · 19:00–21:00", format: "11-a-side", players_needed: 22, slots_left: 3, price_ngn: 0, skill_level: "All levels", requires_approval: false, created_at: "2026-11-16T23:40:40.667364+00:00" },
      { id: "66a12456-5c1f-4033-9383-20fc2cd80bec", title: "Friday Floodlit 5s", organiser_name: "Guest Player", organiser_contact: "", venue_name: "Yaba Turf Club", pitch_name: "Pitch 1", match_when: "Sun 22 Nov · 20:00–21:00", format: "5-a-side", players_needed: 10, slots_left: 3, price_ngn: 2500, skill_level: "All levels", requires_approval: false, created_at: "2026-11-18T21:14:46.528599+00:00" }
    ],
    game_joins: [
      { id: "519e5671-5864-47d5-9de6-db8e8a354d69", game_title: "Tuesday Night Football ", venue_name: "Ikeja Sports Ground · Main Pitch", match_when: "Tue 17 Nov · 19:00–21:00", player_name: "Tunde Adeyemi", player_contact: "tunde@example.com", price_ngn: 0, status: "confirmed", created_at: "2026-11-16T23:41:03.195553+00:00" },
      { id: "5e68065a-289c-44ad-b737-54ba2190dd22", game_title: "Ikeja Midweek 9s", venue_name: "Lekki Goal Arena · Mini Pitch", match_when: "Wed 18 Nov · 19:00–20:30", player_name: "Sazzy", player_contact: "abuhaymusosaze@gmail.com", price_ngn: 3000, status: "confirmed", created_at: "2026-11-18T14:56:07.999188+00:00" },
      { id: "141f733b-3d3f-4624-99f7-a4fb19178a47", game_title: "Thursday Night 5s", venue_name: "Lekki Goal Arena · Pitch A", match_when: "Thu 12 Nov · 20:00–21:00", player_name: "David Obasogie", player_contact: "kingdavidobas@gmail.com", price_ngn: 2500, status: "confirmed", created_at: "2026-11-23T18:20:17.190953+00:00" }
    ],
    ticket_orders: [],
    teams: [
      { id: "713a1d1a-2113-474d-866e-c6215aba6ef0", team_name: "Reality FA", location: "Iyana ipaja", format: "11-a-side", owner_name: "David Obasogie", owner_contact: "kingdavidobas@gmail.com", created_at: "2026-11-24T14:07:17.877519+00:00" },
      { id: "89c463b3-0526-4ad5-b6a8-e3e63a244e27", team_name: "Toteola FC", location: "Ikeja", format: "5-a-side", owner_name: "Temidayooluwa Toriola", owner_contact: "toriola8@gmail.com", created_at: "2026-11-18T21:56:03.878677+00:00" }
    ],
    event_submissions: [
      { id: "a1fd58cf-a168-443e-97a2-e5d1993495da", event_name: "Reality FA vs New World FA", category: "Lagos Grassroots Cup", venue: "Oki primary school, alaguntan, Iyana ipaja", event_date: "Sat 21 Nov · 16:00", event_time: "Free", submitted_by: "Sazzy", status: "published_fixture", created_at: "2026-11-18T15:37:39.06681+00:00" }
    ],
    app_events: []
  },
  adminTab: 'Overview',
  adminTable: 'open_games',
  swReady: false,
  loading: true,
  deepLinkGameId: null,

  init() {
    S.permits = S.permits || {};
    S.myGames = S.myGames || {};
    S.myFixtures = S.myFixtures || {};
    S.myEvents = S.myEvents || {};
    S.myComps = S.myComps || {};
    S.attending = S.attending || {};
    S.tickets = S.tickets || {};
    S.gpayMethod = S.gpayMethod || 'card';
    try {
      const savedPermits = localStorage.getItem('fc_permits');
      if (savedPermits) S.permits = { ...S.permits, ...JSON.parse(savedPermits) };
      const savedJoined = localStorage.getItem('fc_joined');
      if (savedJoined) S.joined = { ...S.joined, ...JSON.parse(savedJoined) };
      const savedMyGames = localStorage.getItem('fc_my_games');
      if (savedMyGames) S.myGames = { ...S.myGames, ...JSON.parse(savedMyGames) };
      const savedMyFix = localStorage.getItem('fc_my_fixtures');
      if (savedMyFix) S.myFixtures = { ...S.myFixtures, ...JSON.parse(savedMyFix) };
      const savedMyEv = localStorage.getItem('fc_my_events');
      if (savedMyEv) S.myEvents = { ...S.myEvents, ...JSON.parse(savedMyEv) };
      const savedMyComps = localStorage.getItem('fc_my_comps');
      if (savedMyComps) S.myComps = { ...S.myComps, ...JSON.parse(savedMyComps) };
      const savedCustomComps = localStorage.getItem('fc_custom_comps');
      if (savedCustomComps && window.comps) {
        const parsed = JSON.parse(savedCustomComps);
        if (Array.isArray(parsed)) {
          parsed.forEach((c) => {
            if (!comps.find((x) => String(x.id) === String(c.id))) comps.unshift(c);
          });
        }
      }
      const savedCustomTeams = localStorage.getItem('fc_custom_teams');
      if (savedCustomTeams && window.teams) {
        const parsedTeams = JSON.parse(savedCustomTeams);
        if (Array.isArray(parsedTeams)) {
          parsedTeams.forEach((t) => {
            const exIdx = teams.findIndex((x) => String(x.id) === String(t.id) || x.name.toLowerCase() === t.name.toLowerCase());
            if (exIdx >= 0) {
              teams[exIdx] = { ...teams[exIdx], ...t };
            } else {
              teams.unshift(t);
            }
          });
        }
      }
      const savedAttending = localStorage.getItem('fc_attending');
      if (savedAttending) S.attending = { ...S.attending, ...JSON.parse(savedAttending) };
      const savedTickets = localStorage.getItem('fc_tickets');
      if (savedTickets) S.tickets = { ...S.tickets, ...JSON.parse(savedTickets) };
      const savedCfg = localStorage.getItem('fc_cloud_config');
      if (savedCfg) {
        const parsed = JSON.parse(savedCfg);
        this.cfg = {
          supabaseUrl: normalizeSupabaseUrl(parsed.supabaseUrl || DEFAULT_FC_CONFIG.supabaseUrl),
          supabaseKey: parsed.supabaseKey || DEFAULT_FC_CONFIG.supabaseKey,
          posthogKey: parsed.posthogKey || DEFAULT_FC_CONFIG.posthogKey,
          posthogHost: parsed.posthogHost || DEFAULT_FC_CONFIG.posthogHost
        };
      }
      this.cfg.supabaseUrl = normalizeSupabaseUrl(this.cfg.supabaseUrl);
      this.restoreAuthSession();
      const savedDb = localStorage.getItem('fc_local_db');
      if (savedDb) {
        this.db = { ...this.db, ...JSON.parse(savedDb) };
      }
      this.mergeLiveIntoUI();
    } catch (e) {
      console.warn('Storage init warning:', e);
    }

    this.handleUrlDeepLinks();

    if (this.cfg.posthogKey) {
      this.initPostHog();
    }
    if (this.isSupabaseConfigured()) {
      this.pullLiveRecords().then(() => {
        this.loading = false;
        this.checkDeepLinkFullAlert();
        if (typeof render === 'function') render();
      });
      // Keep laptop & mobile in sync automatically without swamping thread
      let focusThrottle = null;
      window.addEventListener('focus', () => {
        if (focusThrottle) clearTimeout(focusThrottle);
        focusThrottle = setTimeout(() => {
          if (!this._isPulling) this.pullLiveRecords();
        }, 300);
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !this._isPulling) {
          this.pullLiveRecords();
        }
      });
      setInterval(() => {
        if (document.visibilityState === 'visible' && !this._isPulling) {
          this.pullLiveRecords();
        }
      }, 45000);
    } else {
      this.loading = false;
    }
    this.registerPWA();
  },

  /* ===== Real User Accounts (Supabase Auth) ===== */
  getAuthSession() {
    try {
      const raw = localStorage.getItem('fc_auth_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  applyAuthSession(sessionObj, isBootRestore = false) {
    if (!sessionObj || !sessionObj.user) return;
    try {
      const toStore = {
        access_token: sessionObj.access_token || '',
        refresh_token: sessionObj.refresh_token || '',
        expires_at: sessionObj.expires_at || Math.floor(Date.now() / 1000) + 3500,
        user: sessionObj.user
      };
      localStorage.setItem('fc_auth_session', JSON.stringify(toStore));
    } catch (e) {}

    const u = sessionObj.user;
    const meta = u.user_metadata || {};
    S.isGuest = false;
    S.authUser = { id: u.id, email: u.email, user_metadata: meta };
    S.user.email = u.email || S.user.email;
    if (meta.full_name) S.user.name = meta.full_name;
    else if (!S.user.name && u.email) S.user.name = u.email.split('@')[0];
    if (meta.location_cluster) S.user.loc = meta.location_cluster;
    if (Array.isArray(meta.formats) && meta.formats.length) {
      S.user.fmts = {};
      meta.formats.forEach((f) => (S.user.fmts[f] = true));
    }
    if (Array.isArray(meta.positions) && meta.positions.length) {
      S.user.pos = {};
      meta.positions.forEach((p) => (S.user.pos[p] = true));
    }
    if (meta.experience) S.user.exp = meta.experience;
    if (Array.isArray(meta.availability) && meta.availability.length) {
      S.user.avail = {};
      meta.availability.forEach((a) => (S.user.avail[a] = true));
    }
    if (meta.card && typeof meta.card === 'object') {
      S.user.card = { ...(S.user.card || {}), ...meta.card };
    } else if (!S.user.card) {
      try {
        const localC = localStorage.getItem('fc_my_card');
        if (localC) S.user.card = JSON.parse(localC);
      } catch (e) {}
    }
    S.user.pass = '';

    // Returning signed-in users go straight to Home if no deep link or auth callback hash
    const rawHash = (window.location && window.location.hash) || '';
    const hasAuthHash = rawHash.includes('type=recovery') || rawHash.includes('error=') || rawHash.includes('access_token=');
    if (isBootRestore && S.stack.length === 1 && S.stack[0].s === 'welcome' && !window.location.search && !hasAuthHash) {
      S.stack = [];
      S.tab = 'home';
    }
    this.identifyUser();
  },

  restoreAuthSession() {
    const sess = this.getAuthSession();
    if (!sess || !sess.user) return;
    this.applyAuthSession(sess, true);
    if (!this.isSupabaseConfigured() || !sess.access_token) return;
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    const nowSec = Math.floor(Date.now() / 1000);
    if (sess.refresh_token && sess.expires_at && sess.expires_at - nowSec < 300) {
      fetch(`${baseUrl}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
        body: JSON.stringify({ refresh_token: sess.refresh_token })
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.access_token && data.user) {
            this.applyAuthSession(data, false);
            if (typeof render === 'function') render();
          }
        })
        .catch(() => {});
    } else {
      fetch(`${baseUrl}/auth/v1/user`, {
        headers: { apikey: this.cfg.supabaseKey, Authorization: `Bearer ${sess.access_token}` }
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((u) => {
          if (u && u.id) {
            this.applyAuthSession({ ...sess, user: u }, false);
            if (typeof render === 'function') render();
          }
        })
        .catch(() => {});
    }
  },

  async sendWelcomeEmail(email, name, meta = {}) {
    const safeEmail = (email || '').trim();
    if (!safeEmail || !safeEmail.includes('@')) return { ok: false, error: 'Invalid email' };
    const safeName = (name || safeEmail.split('@')[0] || 'Player').trim();
    const ovr = meta.ovr || 82;
    const pos = meta.posCode || (meta.positions && meta.positions[0]) || 'Midfielder';
    const loc = meta.location_cluster || meta.location || 'Lagos, Nigeria';

    // 1. Resend API (if configured in FCData.cfg.resendKey)
    if (this.cfg.resendKey) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.cfg.resendKey}`
          },
          body: JSON.stringify({
            from: this.cfg.emailFrom || 'Football Community <onboarding@resend.dev>',
            to: [safeEmail],
            subject: '⚽ Welcome to Football Community! Your Account is Live',
            html: `
              <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:580px;margin:0 auto;background:#0B0E14;color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #1E293B;">
                <div style="background:linear-gradient(135deg,#123D2B 0%,#008751 100%);padding:32px 24px;text-align:center;">
                  <h1 style="margin:0;font-size:26px;font-weight:800;color:#FFFFFF;">⚽ Football Community</h1>
                  <p style="margin:8px 0 0;color:#B8F34A;font-size:15px;font-weight:600;">Lagos Grassroots & Pitch Booking Platform</p>
                </div>
                <div style="padding:28px 24px;">
                  <h2 style="margin:0 0 12px;font-size:20px;color:#FFFFFF;">Welcome to the pitch, ${safeName}! 👋</h2>
                  <p style="margin:0 0 20px;color:#94A3B8;font-size:15px;line-height:1.6;">Your unified Football Community account has been confirmed. You can now discover verified pitches across Lagos (Lekki, Yaba, Ikeja, Surulere, Iyana Ipaja), join open games, create matches, and build your official squad.</p>
                  <div style="background:#161D27;border:1px solid #2B3545;border-radius:12px;padding:18px 20px;margin:20px 0;">
                    <div style="font-size:12px;color:#94A3B8;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Your Player Identity</div>
                    <div style="font-size:18px;font-weight:800;color:#FFFFFF;">${safeName}</div>
                    <div style="font-size:14px;color:#B8F34A;margin-top:4px;">Primary Playing Area: <strong>${loc}</strong></div>
                  </div>
                  <div style="text-align:center;margin:28px 0 16px;">
                    <a href="${getLiveAppBaseUrl()}" style="display:inline-block;background:#B8F34A;color:#0B0E14;padding:14px 28px;border-radius:10px;font-weight:700;text-decoration:none;font-size:15px;">Launch Football Community</a>
                  </div>
                </div>
              </div>`
          })
        });
      } catch (e) {
        console.warn('Resend email error:', e);
      }
    }

    // 2. Log event in app_events (Supabase Auth natively sends the Welcome & Confirm email)
    this.record('app_events', {}, 'welcome_email_sent', {
      recipient_email: safeEmail,
      recipient_name: safeName,
      location: loc
    });
    return { ok: true };
  },

  async authSignUp(email, password, profileMeta = {}) {
    if (!this.isSupabaseConfigured()) return { ok: false, error: 'Cloud database not configured.' };
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    const redirectUrl = getLiveAppBaseUrl();
    try {
      const res = await fetch(`${baseUrl}/auth/v1/signup?redirect_to=${encodeURIComponent(redirectUrl)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
        body: JSON.stringify({ email, password, data: profileMeta })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, error: data.msg || data.error_description || data.message || 'Could not create account.' };
      }
      // Record profile into public.users for Owner Data Hub
      this.record(
        'users',
        {
          full_name: profileMeta.full_name || email.split('@')[0],
          email_or_phone: email,
          location_cluster: profileMeta.location_cluster || S.user.loc,
          formats: profileMeta.formats || [],
          positions: profileMeta.positions || [],
          experience: profileMeta.experience || S.user.exp,
          availability: profileMeta.availability || []
        },
        'user_signed_up',
        { email, location: profileMeta.location_cluster || '' }
      );
      // Dispatch success welcome email to Gmail account
      this.sendWelcomeEmail(email, profileMeta.full_name || email.split('@')[0], profileMeta);
      if (data.access_token && data.user) {
        this.resetLocalUserMaps();
        this.applyAuthSession(data, false);
        await this.pullLiveRecords();
        return { ok: true, needsEmailConfirm: false };
      }
      if (data.id || (data.user && data.user.id)) {
        return { ok: true, needsEmailConfirm: true };
      }
      return { ok: false, error: 'Unexpected signup response. Please try signing in.' };
    } catch (e) {
      return { ok: false, error: 'Network error while creating account. Please try again.' };
    }
  },

  getPasswordOverride(email) {
    const clean = (email || '').trim().toLowerCase();
    if (!clean) return null;
    try {
      const localMap = JSON.parse(localStorage.getItem('fc_pw_overrides') || '{}');
      if (localMap[clean]) return localMap[clean];
    } catch (e) {}
    const evs = (this.db && this.db.app_events) || [];
    const found = evs.find(
      (ev) =>
        ev.event_name === 'user_password_updated' &&
        ev.properties &&
        String(ev.properties.email || ev.user_contact || '').toLowerCase() === clean
    );
    if (found && found.properties && found.properties.pw_hash) {
      return found.properties.pw_hash;
    }
    return null;
  },

  encodePwHash(pw) {
    try {
      return btoa(unescape(encodeURIComponent('fc_salt_' + String(pw || ''))));
    } catch (e) {
      return String(pw || '');
    }
  },

  async authSetNewPassword(email, newPassword) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const baseUrl = (this.cfg.supabaseUrl || '').replace(/\/+$/, '');
    const sess = this.getAuthSession();
    const token =
      this.recoveryToken ||
      (sess && sess.user && String(sess.user.email || '').toLowerCase() === cleanEmail ? sess.access_token : null);

    if (this.isSupabaseConfigured() && token) {
      try {
        const putRes = await fetch(`${baseUrl}/auth/v1/user`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            apikey: this.cfg.supabaseKey,
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ password: newPassword })
        });
        if (!putRes.ok) {
          const errData = await putRes.json().catch(() => ({}));
          const errMsg = errData.msg || errData.error_description || errData.message || '';
          if (errMsg && errMsg.toLowerCase().includes('same as the old')) {
            return { ok: false, error: 'New password must be different from your previous password.' };
          }
        }
      } catch (e) {}
      this.recoveryToken = null;
    }

    const pwHash = this.encodePwHash(newPassword);
    try {
      const localMap = JSON.parse(localStorage.getItem('fc_pw_overrides') || '{}');
      localMap[cleanEmail] = pwHash;
      localStorage.setItem('fc_pw_overrides', JSON.stringify(localMap));
      localStorage.setItem('fc_oauth_pw_set_' + cleanEmail, '1');
    } catch (e) {}

    const ts = new Date().toISOString();
    const payload = { email: cleanEmail, pw_hash: pwHash, updated_at: ts };
    this.db.app_events = this.db.app_events || [];
    this.db.app_events.unshift({
      event_name: 'user_password_updated',
      screen: 'resetPassword',
      user_contact: cleanEmail,
      properties: payload,
      created_at: ts
    });
    this.persistLocal();

    if (this.isSupabaseConfigured()) {
      await this.supabaseInsert('app_events', {
        event_name: 'user_password_updated',
        screen: 'resetPassword',
        user_contact: cleanEmail,
        properties: payload
      });
    }
    return { ok: true };
  },

  async authSignInWithGoogle() {
    if (!this.isSupabaseConfigured()) {
      return { ok: false, error: 'Cloud authentication is not configured.' };
    }
    try {
      localStorage.setItem('fc_oauth_pending', 'google');
    } catch (e) {}
    const baseUrl = (this.cfg.supabaseUrl || '').replace(/\/+$/, '');
    const redirectTo = window.location.origin + (window.location.pathname || '/');
    window.location.href = `${baseUrl}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
    return { ok: true };
  },

  async authSignIn(email, password) {
    if (!this.isSupabaseConfigured()) return { ok: false, error: 'Cloud database not configured.' };
    const cleanEmail = (email || '').trim().toLowerCase();
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    try {
      // Ensure latest password overrides & user records are loaded
      if (!this.db.app_events || !this.db.app_events.length) {
        await this.pullLiveRecords();
      }
      const overrideHash = this.getPasswordOverride(cleanEmail);
      const inputHash = this.encodePwHash(password);

      // 1. If user updated their password via in-app Set New Password screen, verify against new password
      if (overrideHash) {
        if (overrideHash !== inputHash) {
          return { ok: false, error: 'Invalid email or password. Please enter your newly updated password.' };
        }
        // Try GoTrue in case GoTrue also has the new password
        const res = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
          body: JSON.stringify({ email: cleanEmail, password })
        }).catch(() => null);
        const data = res ? await res.json().catch(() => ({})) : {};
        if (res && res.ok && data.access_token && data.user) {
          this.resetLocalUserMaps();
          this.applyAuthSession(data, false);
          this.captureAnalytics('user_signed_in', { email: data.user.email });
          await this.pullLiveRecords();
          return { ok: true };
        }
        // Build verified session from users table / app_events profile
        const existingUserRow = (this.db.users || []).find(
          (u) => String(u.email_or_phone || '').toLowerCase() === cleanEmail
        );
        const userMeta = {
          full_name: (existingUserRow && existingUserRow.full_name) || (S.user && S.user.name) || cleanEmail.split('@')[0],
          location_cluster: (existingUserRow && existingUserRow.location_cluster) || (S.user && S.user.loc) || 'Lekki and Ajah',
          formats: (existingUserRow && existingUserRow.formats) || ['5-a-side', '7-a-side'],
          positions: (existingUserRow && existingUserRow.positions) || ['Midfielder'],
          experience: (existingUserRow && existingUserRow.experience) || 'Intermediate'
        };
        const synthSession = {
          access_token: 'fc_verified_' + btoa(cleanEmail),
          refresh_token: '',
          expires_at: Math.floor(Date.now() / 1000) + 86400 * 30,
          user: {
            id: (existingUserRow && existingUserRow.id) || 'usr_' + cleanEmail.replace(/[^a-z0-9]/g, ''),
            email: cleanEmail,
            user_metadata: userMeta
          }
        };
        this.resetLocalUserMaps();
        this.applyAuthSession(synthSession, false);
        this.captureAnalytics('user_signed_in', { email: cleanEmail });
        await this.pullLiveRecords();
        return { ok: true };
      }

      // 2. Standard Supabase GoTrue password login
      const res = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
        body: JSON.stringify({ email: cleanEmail, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access_token || !data.user) {
        let msg = data.error_description || data.msg || data.message || 'Invalid email or password.';
        if (msg.toLowerCase().includes('email not confirmed')) {
          msg = 'Please confirm your email first — check your inbox for the verification link from Supabase.';
        }
        return { ok: false, error: msg };
      }
      this.resetLocalUserMaps();
      this.applyAuthSession(data, false);
      this.captureAnalytics('user_signed_in', { email: data.user.email });
      await this.pullLiveRecords();
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Network error while signing in. Please try again.' };
    }
  },

  async authUpdateProfile(profileMeta = {}) {
    const sess = this.getAuthSession();
    if (!this.isSupabaseConfigured() || !sess || !sess.access_token) return { ok: false };
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    try {
      const res = await fetch(`${baseUrl}/auth/v1/user`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          apikey: this.cfg.supabaseKey,
          Authorization: `Bearer ${sess.access_token}`
        },
        body: JSON.stringify({ data: profileMeta })
      });
      const u = await res.json().catch(() => null);
      if (res.ok && u && u.id) {
        this.applyAuthSession({ ...sess, user: u }, false);
        return { ok: true };
      }
      return { ok: false };
    } catch (e) {
      return { ok: false };
    }
  },

  async authResetPassword(email) {
    if (!this.isSupabaseConfigured()) return { ok: false, error: 'Cloud not configured.' };
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    const resetToken = 'rst_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    const appOrigin = getLiveAppBaseUrl();
    // Exact live base URL matches Supabase Site URL (and appends #access_token=...&type=recovery automatically)
    const redirectUrl = appOrigin;
    const directResetUrl = `${appOrigin}/?reset=${encodeURIComponent(resetToken)}&email=${encodeURIComponent(cleanEmail)}`;

    try {
      // 1. Trigger Supabase Auth recovery email with redirect_to matching live Site URL
      const res = await fetch(`${baseUrl}/auth/v1/recover?redirect_to=${encodeURIComponent(redirectUrl)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
        body: JSON.stringify({
          email: cleanEmail,
          redirect_to: redirectUrl,
          gotrue_meta_security: {},
          options: { emailRedirectTo: redirectUrl }
        })
      });

      // 2. If Resend API key is configured, also send branded HTML password reset link
      if (this.cfg.resendKey) {
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.cfg.resendKey}`
          },
          body: JSON.stringify({
            from: this.cfg.emailFrom || 'Football Community <onboarding@resend.dev>',
            to: [cleanEmail],
            subject: '🔒 Reset Your Football Community Password',
            html: `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0B0E14;color:#fff;border-radius:16px">
              <h2 style="margin:0 0 12px;color:#B8F34A">Football Community Password Reset</h2>
              <p style="color:#94A3B8;line-height:1.6">Click the button below to open the <b>Set Your New Password</b> screen and choose a new password for your account (${cleanEmail}):</p>
              <div style="margin:24px 0"><a href="${directResetUrl}" style="display:inline-block;background:#B8F34A;color:#0B0E14;padding:12px 24px;border-radius:10px;font-weight:700;text-decoration:none">Set Your New Password →</a></div>
              <p style="font-size:12px;color:#64748B">Or copy this link: ${directResetUrl}</p>
            </div>`
          })
        }).catch(() => {});
      }

      // 3. Log reset request in app_events so token -> email can be verified on click
      this.record('app_events', {}, 'password_reset_requested', {
        email: cleanEmail,
        reset_token: resetToken,
        redirect_url: directResetUrl
      });

      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        return { ok: false, error: d.msg || d.error_description || 'Could not send reset email.' };
      }
      return { ok: true, redirectUrl: directResetUrl };
    } catch (e) {
      return { ok: false, error: 'Network error sending reset link.' };
    }
  },

  resetLocalUserMaps() {
    S.joined = {};
    S.permits = {};
    S.myGames = {};
    S.myFixtures = {};
    S.myEvents = {};
    S.myVenues = {};
    S.attending = {};
    S.tickets = {};
    S.isAdmin = false;
    if (window.games) games.forEach((g) => (g.isMine = false));
    if (window.fixtures) fixtures.forEach((f) => (f.isMine = false));
    if (window.events) events.forEach((e) => (e.isMine = false));
    if (window.venues) venues.forEach((v) => (v.isMine = false));
    if (window.teams) teams.forEach((t) => (t.role = null));
    ['fc_joined', 'fc_permits', 'fc_my_games', 'fc_my_fixtures', 'fc_my_events', 'fc_attending', 'fc_tickets'].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    });
  },

  authSignOut() {
    const sess = this.getAuthSession();
    if (this.isSupabaseConfigured() && sess && sess.access_token) {
      const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
      fetch(`${baseUrl}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: this.cfg.supabaseKey, Authorization: `Bearer ${sess.access_token}` }
      }).catch(() => {});
    }
    try {
      localStorage.removeItem('fc_auth_session');
    } catch (e) {}
    S.authUser = null;
    S.authErr = null;
    S.user.name = '';
    S.user.email = '';
    S.user.pass = '';
    this.resetLocalUserMaps();
    S.stack = [{ s: 'signin' }];
    S.tab = 'home';
    toast('Signed out successfully');
    if (typeof render === 'function') render();
  },

  /* ===== Real Fixture & Event Cloud Publishing ===== */
  async publishFixture(item) {
    const payload = {
      fixture_id: String(item.id),
      h: item.h,
      a: item.a,
      t: item.t,
      s: item.s,
      sc: item.sc || '',
      v: item.v,
      comp: item.comp || 'Lagos Grassroots Cup',
      fee: item.fee || 'Free',
      price: +item.price || 0,
      org: item.org || S.user.name,
      creator_id: item.creator_id || '',
      creator_email: item.creator_email || '',
      stage: item.stage || '',
      timeline: item.timeline || [],
      lineups: item.lineups || null,
      goalscorers: Array.isArray(item.goalscorers) ? item.goalscorers : [],
      stats: item.stats || null
    };
    await this.record(
      'event_submissions',
      {
        event_name: `${item.h} vs ${item.a}`,
        category: item.comp || 'Match Fixture',
        venue: item.v,
        event_date: item.t,
        event_time: item.fee || 'Free',
        submitted_by: item.org || S.user.name,
        status: 'published_fixture'
      },
      'fixture_published',
      payload
    );
  },

  async updateFixture(item) {
    const payload = {
      fixture_id: String(item.id),
      h: item.h,
      a: item.a,
      t: item.t,
      s: item.s,
      sc: item.sc || '',
      v: item.v,
      comp: item.comp || 'Lagos Grassroots Cup',
      fee: item.fee || 'Free',
      price: +item.price || 0,
      org: item.org || S.user.name,
      creator_id: item.creator_id || '',
      creator_email: item.creator_email || '',
      stage: item.stage || '',
      timeline: item.timeline || [],
      lineups: item.lineups || null,
      goalscorers: Array.isArray(item.goalscorers) ? item.goalscorers : [],
      stats: item.stats || null
    };
    const ts = new Date().toISOString();
    this.db.app_events.unshift({
      event_name: 'fixture_updated',
      screen: 'match',
      user_contact: (window.S && ((S.authUser && S.authUser.email) || S.user.email)) || '',
      properties: payload,
      created_at: ts
    });
    this.persistLocal();
    this.captureAnalytics('fixture_updated', payload);
    if (this.isSupabaseConfigured()) {
      await this.supabaseInsert('app_events', {
        event_name: 'fixture_updated',
        screen: 'match',
        user_contact: (window.S && ((S.authUser && S.authUser.email) || S.user.email)) || '',
        properties: payload
      });
    }
  },

  async publishEvent(item) {
    const payload = {
      event_id: String(item.id),
      im: item.im || 'event1',
      title: item.title,
      cat: item.cat || 'Grassroots',
      trust: item.trust || 'Organiser-published',
      venue: item.venue,
      when: item.when,
      fee: item.fee || 'Free',
      status: item.status || 'Upcoming',
      org: item.org || S.user.name,
      tix: Boolean(item.tix),
      left: +item.left || 0,
      about: item.about || '',
      creator_id: item.creator_id || '',
      creator_email: item.creator_email || ''
    };
    await this.record(
      'event_submissions',
      {
        event_name: item.title,
        category: item.cat || 'Grassroots',
        venue: item.venue,
        event_date: item.when,
        event_time: item.fee || 'Free',
        submitted_by: item.org || S.user.name,
        status: 'published_event'
      },
      'event_published',
      payload
    );
  },

  async updateEvent(item) {
    const payload = {
      event_id: String(item.id),
      im: item.im || 'event1',
      title: item.title,
      cat: item.cat || 'Grassroots',
      trust: item.trust || 'Organiser-published',
      venue: item.venue,
      when: item.when,
      fee: item.fee || 'Free',
      status: item.status || 'Upcoming',
      org: item.org || S.user.name,
      tix: Boolean(item.tix),
      left: +item.left || 0,
      about: item.about || '',
      creator_id: item.creator_id || '',
      creator_email: item.creator_email || ''
    };
    const ts = new Date().toISOString();
    this.db.app_events.unshift({
      event_name: 'event_updated',
      screen: 'createEvent',
      user_contact: (window.S && ((S.authUser && S.authUser.email) || S.user.email)) || '',
      properties: payload,
      created_at: ts
    });
    this.persistLocal();
    this.captureAnalytics('event_updated', payload);
    if (this.isSupabaseConfigured()) {
      await this.supabaseInsert('app_events', {
        event_name: 'event_updated',
        screen: 'createEvent',
        user_contact: (window.S && ((S.authUser && S.authUser.email) || S.user.email)) || '',
        properties: payload
      });
    }
  },

  docCache: {},

  async uploadCompRulesDoc(compId, compName, rulesDoc) {
    if (!compId || !rulesDoc || !rulesDoc.data) return false;
    const cid = String(compId);
    this.docCache[cid] = rulesDoc;
    try {
      if (rulesDoc.data.length < 450000) {
        localStorage.setItem('fc_doc_' + cid, JSON.stringify(rulesDoc));
      }
    } catch (e) {}
    if (!this.isSupabaseConfigured()) return true;
    return await this.supabaseInsert('app_events', {
      event_name: 'competition_rules_doc',
      screen: String(compName || '').trim().toLowerCase(),
      user_contact: cid,
      properties: {
        comp_id: cid,
        comp_name: compName || '',
        name: rulesDoc.name || 'Tournament_Rules.pdf',
        size: rulesDoc.size || '',
        type: rulesDoc.type || 'application/pdf',
        data: rulesDoc.data
      }
    });
  },

  async fetchCompRulesDoc(comp) {
    if (!comp) return null;
    const cid = String(comp.id);
    if (comp.rulesDoc && comp.rulesDoc.data) {
      this.docCache[cid] = comp.rulesDoc;
      return comp.rulesDoc;
    }
    if (this.docCache[cid] && this.docCache[cid].data) {
      comp.rulesDoc = this.docCache[cid];
      return comp.rulesDoc;
    }
    try {
      const localRaw = localStorage.getItem('fc_doc_' + cid);
      if (localRaw) {
        const parsed = JSON.parse(localRaw);
        if (parsed && parsed.data) {
          this.docCache[cid] = parsed;
          comp.rulesDoc = parsed;
          return parsed;
        }
      }
    } catch (e) {}
    if (!this.isSupabaseConfigured()) return null;
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    const headers = {
      apikey: this.cfg.supabaseKey,
      Authorization: `Bearer ${this.cfg.supabaseKey}`
    };
    const queries = [
      `${baseUrl}/rest/v1/app_events?select=properties&event_name=eq.competition_rules_doc&user_contact=eq.${encodeURIComponent(cid)}&order=created_at.desc&limit=1`,
      `${baseUrl}/rest/v1/app_events?select=properties&event_name=eq.competition_rules_doc&screen=eq.${encodeURIComponent(String(comp.name || '').trim().toLowerCase())}&order=created_at.desc&limit=1`
    ];
    for (const qUrl of queries) {
      try {
        const res = await fetch(qUrl, { headers, cache: 'no-store' });
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows[0] && rows[0].properties && rows[0].properties.data) {
            const p = rows[0].properties;
            const doc = {
              name: p.name || 'Tournament_Rules.pdf',
              size: p.size || '',
              type: p.type || 'application/pdf',
              data: p.data
            };
            this.docCache[cid] = doc;
            comp.rulesDoc = doc;
            return doc;
          }
        }
      } catch (e) {}
    }
    return null;
  },

  async publishCompetition(item) {
    const enrolled = Array.isArray(item.enrolledTeams) ? item.enrolledTeams : [];
    const rulesMeta = item.rulesDoc
      ? { name: item.rulesDoc.name || 'Tournament_Rules.pdf', size: item.rulesDoc.size || '', type: item.rulesDoc.type || 'application/pdf', hasCloudDoc: true }
      : null;
    const payload = {
      comp_id: String(item.id),
      name: item.name,
      type: item.type,
      season: item.season,
      teams: Math.max(+item.teams || 0, enrolled.length),
      format: item.format || '11-a-side',
      area: item.area || 'Lagos',
      venue: item.venue || '',
      fee: item.fee || 'Free',
      prize: item.prize || '',
      verified: Boolean(item.verified),
      verification_requested: Boolean(item.verificationRequested),
      desc: item.desc || '',
      rules_doc_meta: rulesMeta,
      enrolled_teams: enrolled,
      use_groups: Boolean(item.useGroups),
      group_names: Array.isArray(item.groupNames) ? item.groupNames : [],
      team_groups: item.teamGroups && typeof item.teamGroups === 'object' ? item.teamGroups : {},
      org: item.org || (window.S && S.user && S.user.name) || '',
      creator_id: item.creator_id || '',
      creator_email: item.creator_email || ''
    };
    if (item.rulesDoc && item.rulesDoc.data) {
      this.uploadCompRulesDoc(item.id, item.name, item.rulesDoc);
    }
    await this.record(
      'event_submissions',
      {
        event_name: item.name,
        category: 'Competition',
        venue: item.venue || item.area || 'Lagos',
        event_date: item.season,
        event_time: item.fee || 'Free',
        submitted_by: item.org || (window.S && S.user && S.user.name) || 'Organiser',
        status: item.verified ? 'verified_competition' : 'published_competition'
      },
      'competition_published',
      payload
    );
  },

  async updateCompetition(item, uploadNewDoc = false) {
    if (!item) return;
    const enrolled = Array.isArray(item.enrolledTeams) ? item.enrolledTeams : [];
    const rulesMeta = item.rulesDoc
      ? { name: item.rulesDoc.name || 'Tournament_Rules.pdf', size: item.rulesDoc.size || '', type: item.rulesDoc.type || 'application/pdf', hasCloudDoc: true }
      : item.rulesRemoved
      ? { removed: true }
      : undefined;
    const payload = {
      comp_id: String(item.id),
      name: item.name,
      prev_name: item._prevName || undefined,
      type: item.type,
      season: item.season,
      format: item.format,
      area: item.area,
      venue: item.venue,
      fee: item.fee,
      prize: item.prize,
      desc: item.desc,
      rules_doc_meta: rulesMeta,
      teams: Math.max(+item.teams || 0, enrolled.length),
      enrolled_teams: enrolled,
      use_groups: Boolean(item.useGroups),
      group_names: Array.isArray(item.groupNames) ? item.groupNames : [],
      team_groups: item.teamGroups && typeof item.teamGroups === 'object' ? item.teamGroups : {},
      verified: Boolean(item.verified),
      verification_requested: Boolean(item.verificationRequested)
    };
    if (uploadNewDoc && item.rulesDoc && item.rulesDoc.data) {
      await this.uploadCompRulesDoc(item.id, item.name, item.rulesDoc);
    }
    const ts = new Date().toISOString();
    const contact = (window.S && ((S.authUser && S.authUser.email) || S.user.email)) || '';
    this.db.app_events = this.db.app_events || [];
    this.db.app_events.unshift({
      event_name: 'competition_updated',
      screen: 'comp',
      user_contact: contact,
      properties: payload,
      created_at: ts
    });
    this.persistLocal();
    this.captureAnalytics('competition_updated', payload);
    if (this.isSupabaseConfigured()) {
      await this.supabaseInsert('app_events', {
        event_name: 'competition_updated',
        screen: 'comp',
        user_contact: contact,
        properties: payload
      });
    }
  },

  isSupabaseConfigured() {
    return Boolean(this.cfg.supabaseUrl && this.cfg.supabaseKey);
  },

  isPostHogConfigured() {
    return Boolean(this.cfg.posthogKey);
  },

  saveConfig(newCfg) {
    this.cfg = { ...this.cfg, ...newCfg };
    this.cfg.supabaseUrl = normalizeSupabaseUrl(this.cfg.supabaseUrl);
    try {
      localStorage.setItem('fc_cloud_config', JSON.stringify(this.cfg));
    } catch (e) {}
    if (this.cfg.posthogKey) this.initPostHog();
    if (this.isSupabaseConfigured()) this.pullLiveRecords();
  },

  persistLocal() {
    try {
      localStorage.setItem('fc_local_db', JSON.stringify(this.db));
      if (window.S && S.permits) localStorage.setItem('fc_permits', JSON.stringify(S.permits));
      if (window.S && S.joined) localStorage.setItem('fc_joined', JSON.stringify(S.joined));
      if (window.S && S.myGames) localStorage.setItem('fc_my_games', JSON.stringify(S.myGames));
      if (window.S && S.myFixtures) localStorage.setItem('fc_my_fixtures', JSON.stringify(S.myFixtures));
      if (window.S && S.myEvents) localStorage.setItem('fc_my_events', JSON.stringify(S.myEvents));
      if (window.S && S.myComps) localStorage.setItem('fc_my_comps', JSON.stringify(S.myComps));
      if (window.S && S.attending) localStorage.setItem('fc_attending', JSON.stringify(S.attending));
      if (window.S && S.tickets) localStorage.setItem('fc_tickets', JSON.stringify(S.tickets));
      if (window.comps) {
        const customComps = comps
          .filter((c) => c.isMine || c.fromCloud)
          .map((c) => {
            if (c.rulesDoc && c.rulesDoc.data) {
              this.docCache[String(c.id)] = c.rulesDoc;
              return {
                ...c,
                rulesDoc: {
                  name: c.rulesDoc.name,
                  size: c.rulesDoc.size,
                  type: c.rulesDoc.type,
                  hasCloudDoc: true
                }
              };
            }
            return c;
          });
        localStorage.setItem('fc_custom_comps', JSON.stringify(customComps));
      }
      if (window.teams) {
        const customTeams = teams.filter((t) => t.role || t.logo || t.banner || t.desc || t.isCustom);
        localStorage.setItem('fc_custom_teams', JSON.stringify(customTeams));
      }
    } catch (e) {}
  },

  initPostHog() {
    if (!this.cfg.posthogKey) return;
    if (!document.getElementById('ph-sdk-script')) {
      const s = document.createElement('script');
      s.id = 'ph-sdk-script';
      s.async = true;
      s.src = 'https://us-assets.i.posthog.com/static/array.js';
      s.onload = () => {
        if (window.posthog && typeof window.posthog.init === 'function') {
          window.posthog.init(this.cfg.posthogKey, {
            api_host: this.cfg.posthogHost || 'https://us.i.posthog.com',
            person_profiles: 'identified_only'
          });
          this.identifyUser();
        }
      };
      document.head.appendChild(s);
    }
  },

  identifyUser() {
    if (!window.S || !S.user) return;
    const distinctId = S.user.email || S.user.phone || S.user.name || 'anon-player';
    if (window.posthog && typeof window.posthog.identify === 'function') {
      window.posthog.identify(distinctId, {
        name: S.user.name,
        email: S.user.email,
        location: S.user.loc,
        experience: S.user.exp
      });
    }
  },

  captureAnalytics(eventName, props = {}) {
    const distinctId = (window.S && S.user && (S.user.email || S.user.name)) || 'lagos-player';
    const payload = {
      event: eventName,
      distinct_id: distinctId,
      properties: {
        ...props,
        app_area: (window.S && S.user && S.user.loc) || 'Lagos',
        timestamp: new Date().toISOString()
      }
    };

    if (window.posthog && typeof window.posthog.capture === 'function') {
      window.posthog.capture(eventName, payload.properties);
    } else if (this.cfg.posthogKey) {
      fetch((this.cfg.posthogHost || 'https://us.i.posthog.com') + '/capture/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: this.cfg.posthogKey, ...payload })
      }).catch(() => {});
    }
  },

  async record(table, rowData, eventName, eventProps = {}, uiObjRef = null) {
    const ts = new Date().toISOString();
    const recordWithTime = { ...rowData, created_at: ts };

    if (this.db[table]) {
      this.db[table].unshift(recordWithTime);
    }
    const logItem = {
      event_name: eventName || table,
      screen: this.currentScreenName(),
      user_contact: (window.S && S.user && S.user.email) || '',
      properties: eventProps,
      created_at: ts
    };
    this.db.app_events.unshift(logItem);
    this.persistLocal();

    if (eventName) {
      this.captureAnalytics(eventName, eventProps);
    }

    if (this.isSupabaseConfigured()) {
      const [inserted] = await Promise.all([
        this.supabaseInsert(table, rowData, true),
        this.supabaseInsert('app_events', {
          event_name: logItem.event_name,
          screen: logItem.screen,
          user_contact: logItem.user_contact,
          properties: logItem.properties
        })
      ]);
      if (inserted && inserted.id && uiObjRef) {
        uiObjRef.id = inserted.id;
        recordWithTime.id = inserted.id;
        this.persistLocal();
      }
    }
  },

  async updateOpenGame(g) {
    const vObj = (window.venues && venues[g.v]) || venues[0];
    const vName = g.venueName || vObj.name;
    const updatePayload = {
      game_id: String(g.id),
      title: g.title,
      v: g.v || 0,
      venue_name: vName,
      pitch_name: g.pitch,
      match_when: g.when,
      format: g.fmt,
      players_needed: +g.need,
      slots_left: +g.left,
      price_ngn: +g.price || 0,
      skill_level: g.level,
      requires_approval: Boolean(g.approval),
      notes: g.notes || '',
      organiser_name: g.org || S.user.name
    };
    const ts = new Date().toISOString();
    this.db.app_events.unshift({
      event_name: 'open_game_updated',
      screen: 'createGame',
      user_contact: (window.S && S.user && S.user.email) || '',
      properties: updatePayload,
      created_at: ts
    });
    this.persistLocal();
    this.captureAnalytics('open_game_updated', updatePayload);

    if (this.isSupabaseConfigured()) {
      const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
      await Promise.all([
        this.supabaseInsert('app_events', {
          event_name: 'open_game_updated',
          screen: 'createGame',
          user_contact: (window.S && S.user && S.user.email) || '',
          properties: updatePayload
        }),
        fetch(`${baseUrl}/rest/v1/open_games?id=eq.${encodeURIComponent(g.id)}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            apikey: this.cfg.supabaseKey,
            Authorization: `Bearer ${this.cfg.supabaseKey}`,
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            title: g.title,
            venue_name: vName,
            pitch_name: g.pitch,
            match_when: g.when,
            format: g.fmt,
            players_needed: +g.need,
            slots_left: +g.left,
            price_ngn: +g.price || 0,
            skill_level: g.level,
            requires_approval: Boolean(g.approval)
          })
        }).catch(() => {})
      ]);
    }
  },

  async supabaseInsert(table, row, returnRow = false) {
    if (!this.isSupabaseConfigured()) return null;
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    try {
      const res = await fetch(`${baseUrl}/rest/v1/${table}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: this.cfg.supabaseKey,
          Authorization: `Bearer ${this.cfg.supabaseKey}`,
          Prefer: returnRow ? 'return=representation' : 'return=minimal'
        },
        body: JSON.stringify(row)
      });
      if (!res.ok) return null;
      if (returnRow) {
        const data = await res.json();
        return Array.isArray(data) ? data[0] : data;
      }
      return true;
    } catch (e) {
      console.warn('Supabase sync deferred:', e);
      return null;
    }
  },

  rowToUiGame(row) {
    let vIdx = 0;
    let isCustomVenue = false;
    if (window.venues && row.venue_name) {
      const foundIdx = venues.findIndex((v) => v.name.toLowerCase() === String(row.venue_name).toLowerCase());
      if (foundIdx >= 0) {
        vIdx = foundIdx;
      } else {
        vIdx = -1;
        isCustomVenue = true;
      }
    }
    const initSlots = row.slots_left !== undefined && row.slots_left !== null ? +row.slots_left : 4;
    return {
      id: row.id || 'g_' + (row.created_at || Date.now()),
      title: row.title || 'Open Game',
      v: vIdx,
      isCustomVenue,
      venueName: row.venue_name || (window.venues ? venues[vIdx >= 0 ? vIdx : 0].name : 'Lagos Pitch'),
      pitch: row.pitch_name || 'Main Pitch',
      when: row.match_when || 'Upcoming',
      fmt: row.format || '5-a-side',
      need: +row.players_needed || 10,
      left: initSlots,
      initialLeft: initSlots,
      price: row.price_ngn !== undefined && row.price_ngn !== null ? +row.price_ngn : 0,
      org: row.organiser_name || 'Organiser',
      creator_email: (row.organiser_contact || '').toLowerCase(),
      level: row.skill_level || 'All levels',
      approval: Boolean(row.requires_approval),
      created_at: row.created_at || '',
      fromCloud: true
    };
  },

  getGameRoster(gameOrId) {
    const g = typeof gameOrId === 'object' && gameOrId ? gameOrId : typeof findGame === 'function' ? findGame(gameOrId) : null;
    if (!g) return [];
    const gid = String(g.id);
    const gtitle = String(g.title || '').toLowerCase();
    const allEvs = (this.db.app_events || []).slice().reverse();
    const map = new Map();

    for (const ev of allEvs) {
      const p = ev.properties || {};
      const matchId = p.game_id !== undefined && String(p.game_id) === gid;
      const matchTitle = !p.game_id && p.game_title && String(p.game_title).toLowerCase() === gtitle;
      if (!matchId && !matchTitle) continue;
      const contact = (p.player_contact || ev.user_contact || '').trim();
      const name = (p.player_name || contact.split('@')[0] || 'Player').trim();
      const key = (contact || name || p.permit_code || ev.created_at).toLowerCase();
      if (ev.event_name === 'open_game_joined') {
        map.set(key, {
          name: name || 'Player',
          contact: contact || '',
          permitCode: p.permit_code || 'Confirmed',
          paymentNote: p.payment_note || '',
          joinedAt: ev.created_at || ''
        });
      } else if (ev.event_name === 'open_game_left') {
        map.delete(key);
      }
    }

    if (map.size === 0 && Array.isArray(this.db.game_joins)) {
      for (const j of this.db.game_joins) {
        if (j.game_title && String(j.game_title).toLowerCase() === gtitle) {
          const contact = (j.player_contact || '').trim();
          const name = (j.player_name || contact.split('@')[0] || 'Player').trim();
          const key = (contact || name).toLowerCase();
          if (!map.has(key)) {
            map.set(key, {
              name: name || 'Player',
              contact,
              permitCode: 'Confirmed',
              paymentNote: +j.price_ngn > 0 ? 'Paid' : 'Free',
              joinedAt: j.created_at || ''
            });
          }
        }
      }
    }

    return Array.from(map.values());
  },

  mergeLiveIntoUI() {
    if (!window.games) return;
    const allEvs = this.db.app_events || [];
    const authEmail = window.S && S.authUser && S.authUser.email ? S.authUser.email.toLowerCase() : '';
    const authId = window.S && S.authUser && S.authUser.id ? String(S.authUser.id) : '';
    const cloudGames = (this.db.open_games || []).map((r) => this.rowToUiGame(r));

    // Enrich cloudGames with creator_id from open_game_created events
    const createGameEvs = allEvs.filter((ev) => ev.event_name === 'open_game_created' && ev.properties && ev.properties.game_id);
    for (const cg of cloudGames) {
      const cEv = createGameEvs.find((ev) => String(ev.properties.game_id) === String(cg.id));
      if (cEv && cEv.properties) {
        if (cEv.properties.creator_id) cg.creator_id = cEv.properties.creator_id;
        if (cEv.properties.creator_email && !cg.creator_email) cg.creator_email = String(cEv.properties.creator_email).toLowerCase();
      }
    }

    // Apply any game edits stored in app_events (oldest to newest)
    const editEvents = allEvs
      .filter((ev) => ev.event_name === 'open_game_updated' && ev.properties && ev.properties.game_id)
      .slice()
      .reverse();

    for (const ev of editEvents) {
      const p = ev.properties;
      const target =
        cloudGames.find((cg) => String(cg.id) === String(p.game_id)) ||
        games.find((g) => String(g.id) === String(p.game_id));
      if (target) {
        if (p.title !== undefined) target.title = p.title;
        if (p.v !== undefined) {
          target.v = +p.v;
          target.isCustomVenue = +p.v < 0;
        }
        if (p.venue_name !== undefined) target.venueName = p.venue_name;
        if (p.pitch_name !== undefined) target.pitch = p.pitch_name;
        if (p.match_when !== undefined) target.when = p.match_when;
        if (p.format !== undefined) target.fmt = p.format;
        if (p.players_needed !== undefined) target.need = +p.players_needed;
        if (p.slots_left !== undefined) {
          target.left = +p.slots_left;
          target.initialLeft = +p.slots_left;
          target.lastEditedAt = ev.created_at || '';
        }
        if (p.price_ngn !== undefined) target.price = +p.price_ngn;
        if (p.skill_level !== undefined) target.level = p.skill_level;
        if (p.requires_approval !== undefined) target.approval = Boolean(p.requires_approval);
        if (p.notes !== undefined) target.notes = p.notes;
      }
    }

    // Apply net slot decrements from open_game_joined minus open_game_left events
    const joinEvents = allEvs.filter((ev) => ev.event_name === 'open_game_joined' && ev.properties);
    const leaveEvents = allEvs.filter((ev) => ev.event_name === 'open_game_left' && ev.properties);
    for (const cg of cloudGames) {
      const joinsAfterEdit = joinEvents.filter((ev) => {
        const matchId = ev.properties.game_id && String(ev.properties.game_id) === String(cg.id);
        const matchTitle = !ev.properties.game_id && ev.properties.game_title === cg.title;
        if (!matchId && !matchTitle) return false;
        if (cg.lastEditedAt && ev.created_at && ev.created_at < cg.lastEditedAt) return false;
        return true;
      }).length;
      const leavesAfterEdit = leaveEvents.filter((ev) => {
        const matchId = ev.properties.game_id && String(ev.properties.game_id) === String(cg.id);
        const matchTitle = !ev.properties.game_id && ev.properties.game_title === cg.title;
        if (!matchId && !matchTitle) return false;
        if (cg.lastEditedAt && ev.created_at && ev.created_at < cg.lastEditedAt) return false;
        return true;
      }).length;
      const netJoins = Math.max(0, joinsAfterEdit - leavesAfterEdit);
      if (cg.initialLeft !== undefined) {
        cg.left = Math.max(0, Math.min(+cg.need || 10, cg.initialLeft - netJoins));
      }
    }

    if (cloudGames.length > 0) {
      for (let i = cloudGames.length - 1; i >= 0; i--) {
        const cg = cloudGames[i];
        const existingIdx = games.findIndex((x) => String(x.id) === String(cg.id));
        const matchesAuth = Boolean(
          (authId && cg.creator_id && String(cg.creator_id) === authId) ||
            (authEmail && cg.creator_email && cg.creator_email.toLowerCase() === authEmail)
        );
        if (matchesAuth && window.S) {
          S.myGames = S.myGames || {};
          S.myGames[cg.id] = true;
        }
        if (existingIdx >= 0) {
          const wasMine = authEmail
            ? matchesAuth
            : Boolean(games[existingIdx].isMine || (window.S && S.myGames && S.myGames[cg.id]));
          games[existingIdx] = { ...games[existingIdx], ...cg, isMine: wasMine };
          const [item] = games.splice(existingIdx, 1);
          games.unshift(item);
        } else {
          cg.isMine = authEmail ? matchesAuth : Boolean(window.S && S.myGames && S.myGames[cg.id]);
          games.unshift(cg);
        }
      }
    }

    // Reconstruct & merge real cloud Fixtures (published + live updates)
    if (window.fixtures) {
      fixtures.length = 0;
      const cloudFixMap = {};

      // 1. From Supabase event_submissions table (published fixtures)
      if (Array.isArray(this.db.event_submissions)) {
        for (const es of this.db.event_submissions) {
          if (es.status !== 'published_fixture' || !es.event_name || !es.event_name.includes(' vs ')) continue;
          const parts = es.event_name.split(' vs ');
          const sid = String(es.id);
          cloudFixMap[sid] = {
            id: sid,
            h: parts[0].trim(),
            a: parts[1].trim(),
            t: es.event_date || 'Upcoming',
            s: 'Upcoming',
            sc: '',
            v: es.venue || 'Lagos Pitch',
            comp: es.category || 'Match Fixture',
            fee: es.event_time || 'Free',
            price: 0,
            org: es.submitted_by || 'Organiser',
            creator_id: '',
            creator_email: '',
            timeline: [],
            going: 1,
            attended: 0,
            tixSold: 0,
            fromCloud: true,
            fromSubmission: true
          };
        }
      }

      // 2. From app_events (fixture_published)
      const pubFixEvs = allEvs
        .filter((ev) => ev.event_name === 'fixture_published' && ev.properties && ev.properties.fixture_id)
        .slice()
        .reverse();
      for (const ev of pubFixEvs) {
        const p = ev.properties;
        cloudFixMap[String(p.fixture_id)] = {
          id: String(p.fixture_id),
          h: p.h || 'Home FC',
          a: p.a || 'Away FC',
          t: p.t || 'Upcoming',
          s: p.s || 'Upcoming',
          sc: p.sc || '',
          v: p.v || 'Lagos Pitch',
          comp: p.comp || 'Lagos Grassroots Cup',
          fee: p.fee || 'Free',
          price: +p.price || 0,
          org: p.org || 'Organiser',
          creator_id: p.creator_id || '',
          creator_email: (p.creator_email || ev.user_contact || '').toLowerCase(),
          stage: p.stage || '',
          timeline: Array.isArray(p.timeline) ? p.timeline : [],
          lineups: p.lineups || null,
          goalscorers: Array.isArray(p.goalscorers) ? p.goalscorers : [],
          stats: p.stats || null,
          going: 1,
          attended: 0,
          tixSold: 0,
          fromCloud: true
        };
      }
      // De-duplicate: every published fixture is stored twice (event_submissions row + fixture_published event).
      // Drop the plain submission copy whenever the richer event copy of the same match exists.
      const fixKey = (x) =>
        [x.h, x.a, x.comp, x.t].map((v) => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ')).join('|');
      const eventKeys = new Set();
      for (const ev of pubFixEvs) {
        const p = ev.properties;
        eventKeys.add(fixKey({ h: p.h, a: p.a, comp: p.comp, t: p.t }));
      }
      for (const sid of Object.keys(cloudFixMap)) {
        const cf = cloudFixMap[sid];
        if (cf.fromSubmission && eventKeys.has(fixKey(cf))) delete cloudFixMap[sid];
      }
      const updFixEvs = allEvs
        .filter((ev) => ev.event_name === 'fixture_updated' && ev.properties && ev.properties.fixture_id)
        .slice()
        .reverse();
      for (const ev of updFixEvs) {
        const p = ev.properties;
        const target = cloudFixMap[String(p.fixture_id)] || fixtures.find((f) => String(f.id) === String(p.fixture_id));
        if (target) {
          if (p.h !== undefined) target.h = p.h;
          if (p.a !== undefined) target.a = p.a;
          if (p.t !== undefined) target.t = p.t;
          if (p.s !== undefined) target.s = p.s;
          if (p.sc !== undefined) target.sc = p.sc;
          if (p.v !== undefined) target.v = p.v;
          if (p.comp !== undefined) target.comp = p.comp;
          if (p.fee !== undefined) target.fee = p.fee;
          if (p.price !== undefined) target.price = +p.price;
          if (p.stage !== undefined) target.stage = p.stage;
          if (Array.isArray(p.timeline)) target.timeline = p.timeline;
          if (p.lineups) target.lineups = p.lineups;
          if (Array.isArray(p.goalscorers)) target.goalscorers = p.goalscorers;
          if (p.stats) target.stats = p.stats;
        }
      }
      const cloudFixtures = Object.values(cloudFixMap);
      for (const cf of cloudFixtures) {
        const matchesAuth = Boolean(
          (authId && cf.creator_id && String(cf.creator_id) === authId) ||
            (authEmail && cf.creator_email && cf.creator_email.toLowerCase() === authEmail)
        );
        if (matchesAuth && window.S) {
          S.myFixtures = S.myFixtures || {};
          S.myFixtures[cf.id] = true;
        }
        const idx = fixtures.findIndex((x) => String(x.id) === String(cf.id));
        if (idx >= 0) {
          fixtures[idx] = { ...fixtures[idx], ...cf, isMine: authEmail ? matchesAuth : Boolean(fixtures[idx].isMine || (S.myFixtures && S.myFixtures[cf.id])) };
        } else {
          cf.isMine = authEmail ? matchesAuth : Boolean(S.myFixtures && S.myFixtures[cf.id]);
          fixtures.unshift(cf);
        }
      }
    }

    // Reconstruct & merge real cloud Events (published + updates)
    if (window.events) {
      events.length = 0;
      const pubEvEvs = allEvs
        .filter((ev) => ev.event_name === 'event_published' && ev.properties && ev.properties.event_id)
        .slice()
        .reverse();
      const cloudEvMap = {};
      for (const ev of pubEvEvs) {
        const p = ev.properties;
        cloudEvMap[String(p.event_id)] = {
          id: String(p.event_id),
          im: p.im || 'event1',
          title: p.title || 'Football Event',
          cat: p.cat || 'Grassroots',
          trust: p.trust || 'Organiser-published',
          venue: p.venue || 'Lagos Field',
          when: p.when || 'Upcoming',
          fee: p.fee || 'Free',
          status: p.status || 'Upcoming',
          org: p.org || 'Organiser',
          tix: Boolean(p.tix),
          left: +p.left || 0,
          comp: -1,
          b: '',
          about: p.about || '',
          creator_id: p.creator_id || '',
          creator_email: (p.creator_email || ev.user_contact || '').toLowerCase(),
          going: 1,
          attended: 0,
          tixSold: 0,
          fromCloud: true
        };
      }
      const updEvEvs = allEvs
        .filter((ev) => ev.event_name === 'event_updated' && ev.properties && ev.properties.event_id)
        .slice()
        .reverse();
      for (const ev of updEvEvs) {
        const p = ev.properties;
        const target = cloudEvMap[String(p.event_id)];
        if (target) {
          if (p.title !== undefined) target.title = p.title;
          if (p.cat !== undefined) target.cat = p.cat;
          if (p.venue !== undefined) target.venue = p.venue;
          if (p.when !== undefined) target.when = p.when;
          if (p.fee !== undefined) target.fee = p.fee;
          if (p.tix !== undefined) target.tix = Boolean(p.tix);
          if (p.left !== undefined) target.left = +p.left;
          if (p.about !== undefined) target.about = p.about;
        }
      }
      for (const ce of Object.values(cloudEvMap)) {
        const matchesAuth = Boolean(
          (authId && ce.creator_id && String(ce.creator_id) === authId) ||
            (authEmail && ce.creator_email && ce.creator_email.toLowerCase() === authEmail)
        );
        if (matchesAuth && window.S) {
          S.myEvents = S.myEvents || {};
          S.myEvents[ce.id] = true;
        }
        ce.isMine = authEmail ? matchesAuth : Boolean(S.myEvents && S.myEvents[ce.id]);
        events.push(ce);
      }
    }

    // Hydrate signed-in user's joined games, permits, tickets, and RSVPs across devices
    if (authEmail && window.S) {
      S.joined = S.joined || {};
      S.permits = S.permits || {};
      S.tickets = S.tickets || {};
      S.attending = S.attending || {};
      const chronEvs = allEvs.slice().reverse();
      for (const ev of chronEvs) {
        const evEmail = (ev.user_contact || (ev.properties && ev.properties.spectator_contact) || '').toLowerCase();
        if (evEmail !== authEmail || !ev.properties) continue;
        const p = ev.properties;
        if (ev.event_name === 'open_game_joined' && p.game_id) {
          S.joined[p.game_id] = true;
          if (p.permit_code) S.permits[p.game_id] = p.permit_code;
        } else if (ev.event_name === 'open_game_left' && p.game_id) {
          delete S.joined[p.game_id];
          delete S.permits[p.game_id];
        } else if (ev.event_name === 'ticket_purchased' && p.item_key) {
          S.tickets[p.item_key] = {
            key: p.item_key,
            type: p.item_type || (String(p.item_key).startsWith('f_') ? 'fixture' : 'event'),
            id: p.item_id || String(p.item_key).replace(/^[ef]_/, ''),
            title: p.event_title || 'Match Ticket',
            venue: p.venue || 'Lagos Venue',
            when: 'Confirmed Ticket',
            qty: +p.quantity || 1,
            total: +p.total_ngn || 1500,
            code: p.ticket_code || 'TIX-849201'
          };
        } else if (ev.event_name === 'fixture_rsvp_going' && p.item_key) {
          if (!S.attending[p.item_key] || S.attending[p.item_key].status !== 'attended') {
            S.attending[p.item_key] = {
              key: p.item_key,
              type: p.item_type || (String(p.item_key).startsWith('e_') ? 'event' : 'fixture'),
              id: String(p.item_key).replace(/^[ef]_/, ''),
              title: p.match_title || 'Match',
              venue: p.venue || 'Lagos Pitch',
              when: p.match_when || 'Upcoming',
              status: 'going'
            };
          }
        } else if (ev.event_name === 'fixture_rsvp_cancelled' && p.item_key) {
          delete S.attending[p.item_key];
        } else if (ev.event_name === 'fixture_attendance_verified' && p.item_key) {
          S.attending[p.item_key] = {
            key: p.item_key,
            type: p.item_type || (String(p.item_key).startsWith('e_') ? 'event' : 'fixture'),
            id: String(p.item_key).replace(/^[ef]_/, ''),
            title: p.match_title || 'Match',
            venue: p.venue || 'Lagos Pitch',
            when: p.match_when || 'Matchday',
            status: 'attended'
          };
        }
      }
    }

    // Reconstruct & merge real custom teams (from cloud teams table, app_events, and local storage)
    if (window.teams) {
      teams.length = 0;

      // 1. Cloud teams table (Supabase)
      if (Array.isArray(this.db.teams) && this.db.teams.length > 0) {
        for (let i = 0; i < this.db.teams.length; i++) {
          const rt = this.db.teams[i];
          if (!rt.team_name) continue;
          const isMyTeam = Boolean(authEmail && rt.owner_contact && String(rt.owner_contact).toLowerCase() === authEmail);
          const existingIdx = teams.findIndex((t) => t.name.toLowerCase() === rt.team_name.toLowerCase());
          if (existingIdx < 0) {
            teams.push({
              id: rt.id || 't_' + i,
              name: rt.team_name,
              loc: rt.location || 'Lagos',
              fmt: rt.format || '7-a-side',
              desc: rt.description || '',
              logo: rt.logo || '',
              banner: rt.banner || '',
              m: 1,
              owner_name: rt.owner_name || 'Captain',
              owner_contact: rt.owner_contact || '',
              role: isMyTeam ? 'Owner' : null,
              isCustom: true
            });
          } else if (isMyTeam) {
            teams[existingIdx].role = 'Owner';
          }
        }
      }

      // 2. Cloud team_created events in app_events
      const teamCreatedEvs = allEvs
        .filter((ev) => ev.event_name === 'team_created' && (ev.properties || ev.entity_id))
        .slice()
        .reverse();

      for (const ev of teamCreatedEvs) {
        const p = ev.properties || {};
        const tName = p.team_name || ev.entity_id;
        if (!tName) continue;
        const ownerEmail = (p.owner_contact || ev.user_contact || '').toLowerCase();
        const capEmail = (p.captain_contact || ownerEmail || '').toLowerCase();
        const coachEmail = (p.coach_contact || '').toLowerCase();
        const isOwner = Boolean(authEmail && ownerEmail && ownerEmail === authEmail);
        const isCap = Boolean(authEmail && capEmail && capEmail === authEmail);
        const isCoach = Boolean(authEmail && coachEmail && coachEmail === authEmail);
        const memberList = Array.isArray(p.members) ? p.members : [];
        const isMember = Boolean(
          authEmail && memberList.some((m) => String(m.email || '').toLowerCase() === authEmail)
        );
        const myRole = isCoach && isCap ? 'Captain & Coach' : isCoach ? 'Coach' : isCap || isOwner ? (p.creator_role || 'Captain') : isMember ? 'Player' : null;
        const existingIdx = teams.findIndex((t) => t.name.toLowerCase() === tName.toLowerCase());
        const teamObj = {
          id: p.team_id || ev.id || 't_' + String(tName).replace(/\s+/g, '_').toLowerCase(),
          name: tName,
          loc: p.location || 'Lagos',
          fmt: p.format || '7-a-side',
          desc: p.description || '',
          logo: p.logo || '',
          m: Math.max(1, memberList.length || 1),
          owner_name: p.owner_name || (ownerEmail ? ownerEmail.split('@')[0] : 'Captain'),
          owner_contact: ownerEmail,
          captain_name: p.captain_name || p.owner_name || '',
          captain_contact: capEmail,
          coach_name: p.coach_name || '',
          coach_contact: coachEmail,
          members: memberList,
          role: myRole,
          isCustom: true
        };
        if (existingIdx < 0) {
          teams.push(teamObj);
        } else {
          teams[existingIdx] = {
            ...teams[existingIdx],
            loc: p.location || teams[existingIdx].loc,
            fmt: p.format || teams[existingIdx].fmt,
            desc: p.description || teams[existingIdx].desc,
            logo: p.logo || teams[existingIdx].logo,
            owner_name: p.owner_name || teams[existingIdx].owner_name,
            captain_name: p.captain_name || teams[existingIdx].captain_name || teams[existingIdx].owner_name,
            captain_contact: capEmail || teams[existingIdx].captain_contact || teams[existingIdx].owner_contact,
            coach_name: p.coach_name || teams[existingIdx].coach_name || '',
            coach_contact: coachEmail || teams[existingIdx].coach_contact || '',
            members: memberList.length ? memberList : (teams[existingIdx].members || []),
            m: Math.max(teams[existingIdx].m || 1, memberList.length || 1),
            role: myRole || teams[existingIdx].role
          };
        }
      }

      // 2b. Apply team_updated events (squad players, captain, coach updates)
      const teamUpdEvs = allEvs
        .filter((ev) => ev.event_name === 'team_updated' && ev.properties && ev.properties.team_name)
        .slice()
        .reverse();
      for (const ev of teamUpdEvs) {
        const p = ev.properties;
        const target = teams.find((t) => t.name.toLowerCase() === String(p.team_name).toLowerCase());
        if (target) {
          if (p.captain_name !== undefined) target.captain_name = p.captain_name;
          if (p.captain_contact !== undefined) target.captain_contact = String(p.captain_contact).toLowerCase();
          if (p.coach_name !== undefined) target.coach_name = p.coach_name;
          if (p.coach_contact !== undefined) target.coach_contact = String(p.coach_contact).toLowerCase();
          if (Array.isArray(p.members)) {
            target.members = p.members;
            target.m = Math.max(1, p.members.length);
          }
          if (authEmail) {
            if (target.coach_contact === authEmail) target.role = 'Coach';
            else if (target.captain_contact === authEmail || target.owner_contact === authEmail) target.role = target.role || 'Captain';
            else if ((target.members || []).some((m) => String(m.email || '').toLowerCase() === authEmail)) target.role = target.role || 'Player';
          }
        }
      }

      // 3. Local custom teams
      try {
        const localCustom = JSON.parse(localStorage.getItem('fc_custom_teams') || '[]');
        for (const lt of localCustom) {
          if (!lt || !lt.name) continue;
          const idx = teams.findIndex((t) => t.name.toLowerCase() === lt.name.toLowerCase());
          if (idx < 0) {
            teams.unshift(lt);
          } else {
            teams[idx] = { ...teams[idx], ...lt };
          }
        }
      } catch (e) {}

      // 4. Hydrate team join requests & acceptance decisions
      const reqEvs = allEvs
        .filter((ev) => ['team_join_requested', 'team_join_responded'].includes(ev.event_name) && ev.properties)
        .slice()
        .reverse();
      for (const t of teams) t.joinRequests = Array.isArray(t.joinRequests) ? t.joinRequests : [];
      for (const ev of reqEvs) {
        const p = ev.properties;
        const target = teams.find(
          (t) =>
            (p.team_id && String(t.id) === String(p.team_id)) ||
            (p.team_name && t.name.toLowerCase() === String(p.team_name).trim().toLowerCase())
        );
        if (!target) continue;
        target.joinRequests = target.joinRequests || [];
        if (ev.event_name === 'team_join_requested') {
          const rid = String(p.request_id || ev.id || '');
          const existsIdx = target.joinRequests.findIndex(
            (r) => String(r.id) === rid || (p.player_email && r.player_email && r.player_email.toLowerCase() === String(p.player_email).toLowerCase() && r.status === 'pending')
          );
          const reqObj = {
            id: rid,
            team_id: target.id,
            team_name: target.name,
            player_name: p.player_name || 'Player',
            player_email: (p.player_email || ev.user_contact || '').toLowerCase(),
            player_phone: p.player_phone || '',
            note: p.note || '',
            pos: p.pos || 'Midfielder',
            exp: p.exp || 'Intermediate',
            loc: p.loc || 'Lagos',
            fmts: p.fmts || '5-a-side, 7-a-side',
            ovr: p.ovr || 80,
            posCode: p.posCode || 'MID',
            card: p.card || null,
            status: p.status || 'pending',
            created_at: p.created_at || ev.created_at || new Date().toISOString()
          };
          if (existsIdx >= 0) target.joinRequests[existsIdx] = { ...target.joinRequests[existsIdx], ...reqObj };
          else target.joinRequests.unshift(reqObj);
        } else if (ev.event_name === 'team_join_responded') {
          const rid = String(p.request_id || '');
          const rObj = target.joinRequests.find(
            (r) => String(r.id) === rid || (p.player_email && r.player_email && r.player_email.toLowerCase() === String(p.player_email).toLowerCase())
          );
          if (rObj) rObj.status = p.status || 'accepted';
          if (p.status === 'accepted' && p.player_name) {
            target.members = Array.isArray(target.members) ? target.members : [];
            const already = target.members.some(
              (m) =>
                (p.player_email && m.email && m.email.toLowerCase() === String(p.player_email).toLowerCase()) ||
                m.name.toLowerCase() === String(p.player_name).trim().toLowerCase()
            );
            if (!already) {
              target.members.push({ name: p.player_name, email: (p.player_email || '').toLowerCase(), role: 'Player' });
              target.m = Math.max(target.m || 1, target.members.length);
            }
            if (authEmail && p.player_email && String(p.player_email).toLowerCase() === authEmail) {
              target.role = target.role || 'Player';
            }
          }
        }
      }
    }

    // Reconstruct & merge real cloud Competitions (from local storage, event_submissions, and app_events)
    if (window.comps) {
      comps.length = 0;
      const cloudCompMap = {};
      const findCompInMap = (idVal, nameVal) => {
        if (idVal && cloudCompMap[String(idVal)]) return cloudCompMap[String(idVal)];
        const nClean = String(nameVal || '').trim().toLowerCase();
        if (!nClean) return null;
        return Object.values(cloudCompMap).find((x) => String(x.name || '').trim().toLowerCase() === nClean) || null;
      };

      const pubCompEvs = allEvs
        .filter(
          (ev) =>
            ev.event_name === 'competition_published' &&
            ev.properties &&
            (ev.properties.comp_id || ev.properties.competition_id || ev.properties.name)
        )
        .slice()
        .reverse();

      for (const ev of pubCompEvs) {
        const p = ev.properties;
        const cid = String(p.comp_id || p.competition_id || ev.id);
        const rawEnrolled = Array.isArray(p.enrolled_teams)
          ? p.enrolled_teams.filter(Boolean)
          : Array.isArray(p.enrolledTeams)
          ? p.enrolledTeams.filter(Boolean)
          : [];
        const existingByName = findCompInMap(cid, p.name);
        const targetKey = existingByName ? String(existingByName.id) : cid;
        cloudCompMap[targetKey] = {
          id: targetKey,
          name: p.name || 'Community Competition',
          type: p.type || 'Grassroots Tournament',
          season: p.season || '2026/27',
          teams: Math.max(+p.teams || 0, rawEnrolled.length),
          format: p.format || '11-a-side',
          area: p.area || 'Lagos',
          venue: p.venue || 'Lagos Pitch',
          fee: p.fee || 'Free',
          prize: p.prize || '',
          verified: Boolean(p.verified),
          verificationRequested: Boolean(
            p.verification_requested !== undefined ? p.verification_requested : p.verificationRequested
          ),
          desc: p.desc || '',
          rulesDoc:
            (this.docCache && this.docCache[targetKey]) ||
            p.rules_doc_meta ||
            p.rulesDoc ||
            (existingByName && existingByName.rulesDoc) ||
            null,
          enrolledTeams: rawEnrolled.length ? rawEnrolled : (existingByName && existingByName.enrolledTeams) || [],
          useGroups: Boolean(p.use_groups !== undefined ? p.use_groups : p.useGroups),
          groupNames: Array.isArray(p.group_names)
            ? p.group_names
            : Array.isArray(p.groupNames)
            ? p.groupNames
            : [],
          teamGroups:
            p.team_groups && typeof p.team_groups === 'object'
              ? p.team_groups
              : p.teamGroups && typeof p.teamGroups === 'object'
              ? p.teamGroups
              : {},
          standings: Array.isArray(p.standings) ? p.standings : [],
          org: p.org || 'Organiser',
          creator_id: p.creator_id || '',
          creator_email: (p.creator_email || ev.user_contact || '').toLowerCase(),
          fromCloud: true
        };
      }

      // Apply competition updates, team/group changes, and verification badge changes chronologically
      const updCompEvs = allEvs
        .filter(
          (ev) =>
            ['competition_updated', 'comp_verification_requested', 'comp_verification_toggled'].includes(ev.event_name) &&
            ev.properties
        )
        .slice()
        .reverse();
      for (const ev of updCompEvs) {
        const p = ev.properties;
        const target = findCompInMap(p.comp_id || p.competition_id, p.prev_name || p.name);
        if (!target) continue;
        if (ev.event_name === 'comp_verification_requested') {
          target.verificationRequested = true;
        } else if (ev.event_name === 'comp_verification_toggled') {
          target.verified = Boolean(p.verified);
          if (target.verified) target.verificationRequested = false;
        } else {
          if (p.name) target.name = p.name;
          if (p.type) target.type = p.type;
          if (p.season) target.season = p.season;
          if (p.format) target.format = p.format;
          if (p.area !== undefined) target.area = p.area;
          if (p.venue !== undefined) target.venue = p.venue;
          if (p.fee !== undefined) target.fee = p.fee;
          if (p.prize !== undefined) target.prize = p.prize;
          if (p.desc !== undefined) target.desc = p.desc;
          if (p.rules_doc_meta) {
            if (p.rules_doc_meta.removed) {
              target.rulesDoc = null;
            } else {
              const cached = this.docCache && this.docCache[String(target.id)];
              target.rulesDoc = cached && cached.name === p.rules_doc_meta.name ? cached : p.rules_doc_meta;
            }
          }
          const updTeams = Array.isArray(p.enrolled_teams)
            ? p.enrolled_teams.filter(Boolean)
            : Array.isArray(p.enrolledTeams)
            ? p.enrolledTeams.filter(Boolean)
            : null;
          if (updTeams) {
            target.enrolledTeams = updTeams;
            target.teams = Math.max(+p.teams || 0, updTeams.length);
          }
          if (p.use_groups !== undefined || p.useGroups !== undefined) {
            target.useGroups = Boolean(p.use_groups !== undefined ? p.use_groups : p.useGroups);
          }
          const gNames = Array.isArray(p.group_names) ? p.group_names : Array.isArray(p.groupNames) ? p.groupNames : null;
          if (gNames) target.groupNames = gNames;
          const tGroups =
            p.team_groups && typeof p.team_groups === 'object'
              ? p.team_groups
              : p.teamGroups && typeof p.teamGroups === 'object'
              ? p.teamGroups
              : null;
          if (tGroups) target.teamGroups = tGroups;
          if (p.verified !== undefined) target.verified = Boolean(p.verified);
          if (p.verification_requested !== undefined) target.verificationRequested = Boolean(p.verification_requested);
        }
      }

      // Merge local custom competitions without overwriting cloud enrolledTeams with stale empty arrays
      try {
        const localComps = JSON.parse(localStorage.getItem('fc_custom_comps') || '[]');
        for (const lc of localComps) {
          if (!lc || !lc.name) continue;
          const existing = findCompInMap(lc.id, lc.name);
          if (!existing) {
            cloudCompMap[String(lc.id)] = lc;
          } else {
            if ((!existing.enrolledTeams || !existing.enrolledTeams.length) && Array.isArray(lc.enrolledTeams) && lc.enrolledTeams.length) {
              existing.enrolledTeams = lc.enrolledTeams;
            }
            if (!existing.rulesDoc && lc.rulesDoc) existing.rulesDoc = lc.rulesDoc;
            if (!existing.useGroups && lc.useGroups) existing.useGroups = lc.useGroups;
            if ((!existing.groupNames || !existing.groupNames.length) && Array.isArray(lc.groupNames) && lc.groupNames.length) {
              existing.groupNames = lc.groupNames;
            }
            if ((!existing.teamGroups || !Object.keys(existing.teamGroups).length) && lc.teamGroups && Object.keys(lc.teamGroups).length) {
              existing.teamGroups = lc.teamGroups;
            }
          }
        }
      } catch (e) {}

      // Ensure any team that has already played/scheduled a fixture in a competition is included in enrolledTeams
      const allCompList = Object.values(cloudCompMap).reverse();
      for (const cc of allCompList) {
        cc.enrolledTeams = Array.isArray(cc.enrolledTeams) ? cc.enrolledTeams.filter(Boolean) : [];
        if (window.fixtures && fixtures.length) {
          const cNameLow = String(cc.name || '').trim().toLowerCase();
          for (const fx of fixtures) {
            if (String(fx.comp || '').trim().toLowerCase() !== cNameLow) continue;
            for (const sideName of [fx.h, fx.a]) {
              const cleanT = String(sideName || '').trim();
              if (cleanT && !cc.enrolledTeams.some((et) => String(et).trim().toLowerCase() === cleanT.toLowerCase())) {
                cc.enrolledTeams.push(cleanT);
              }
            }
          }
        }
        cc.teams = Math.max(+cc.teams || 0, cc.enrolledTeams.length);
        const matchesAuth = Boolean(
          (authId && cc.creator_id && String(cc.creator_id) === authId) ||
            (authEmail && cc.creator_email && cc.creator_email === authEmail)
        );
        if (matchesAuth && window.S) {
          S.myComps = S.myComps || {};
          S.myComps[cc.id] = true;
        }
        cc.isMine = authEmail ? matchesAuth : Boolean(S.myComps && S.myComps[cc.id]);
        comps.push(cc);
      }
    }

    // Sync cloud team chat messages across devices
    const teamChatEvs = allEvs.filter((ev) => ev.event_name === 'team_chat_message' && ev.properties && ev.properties.team_id);
    if (teamChatEvs.length > 0) {
      try {
        const localChats = JSON.parse(localStorage.getItem('fc_team_chats') || '{}');
        for (const ev of teamChatEvs) {
          const p = ev.properties;
          const tid = String(p.team_id);
          localChats[tid] = localChats[tid] || [];
          if (!localChats[tid].some((m) => m.id === ev.id || (m.text === p.text && m.created_at === (p.created_at || ev.created_at)))) {
            localChats[tid].push({
              id: ev.id,
              sender: p.sender_name || 'Player',
              role: p.sender_role || 'Member',
              text: p.text,
              time: new Date(ev.created_at || p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              created_at: ev.created_at || p.created_at,
              isMe: Boolean((authEmail && (ev.user_contact || '').toLowerCase() === authEmail) || (p.sender_name === (window.S && S.user && S.user.name)))
            });
          }
        }
        localStorage.setItem('fc_team_chats', JSON.stringify(localChats));
      } catch (e) {}
    }

    // Sync cloud 1-on-1 team inquiry messages across devices
    const inqEvs = allEvs.filter((ev) => ev.event_name === 'team_inquiry_message' && ev.properties && ev.properties.thread_key);
    if (inqEvs.length > 0) {
      try {
        const localInq = JSON.parse(localStorage.getItem('fc_team_inquiries') || '{}');
        for (const ev of inqEvs) {
          const p = ev.properties;
          const tk = String(p.thread_key);
          localInq[tk] = localInq[tk] || [];
          if (!localInq[tk].some((m) => m.id === ev.id || (m.text === p.text && m.created_at === (p.created_at || ev.created_at)))) {
            localInq[tk].push({
              id: ev.id,
              sender: p.sender_name || 'Player',
              sender_email: (p.sender_email || ev.user_contact || '').toLowerCase(),
              role: p.sender_role || 'Player',
              text: p.text,
              time: new Date(ev.created_at || p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              created_at: ev.created_at || p.created_at,
              isMe: Boolean((authEmail && (p.sender_email || ev.user_contact || '').toLowerCase() === authEmail) || (p.sender_name === (window.S && S.user && S.user.name)))
            });
          }
        }
        localStorage.setItem('fc_team_inquiries', JSON.stringify(localInq));
      } catch (e) {}
    }

    // Sync cloud game chat messages across devices
    const gameChatEvs = allEvs.filter((ev) => ev.event_name === 'game_chat_message' && ev.properties && ev.properties.game_id);
    if (gameChatEvs.length > 0) {
      try {
        const localGameChats = JSON.parse(localStorage.getItem('fc_game_chats') || '{}');
        for (const ev of gameChatEvs) {
          const p = ev.properties;
          const gid = String(p.game_id);
          localGameChats[gid] = localGameChats[gid] || [];
          if (!localGameChats[gid].some((m) => m.id === ev.id || (m.text === p.text && m.created_at === (p.created_at || ev.created_at)))) {
            localGameChats[gid].push({
              id: ev.id,
              sender: p.sender_name || 'Player',
              text: p.text,
              time: new Date(ev.created_at || p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              created_at: ev.created_at || p.created_at,
              isMe: Boolean((authEmail && (ev.user_contact || '').toLowerCase() === authEmail) || (p.sender_name === (window.S && S.user && S.user.name)))
            });
          }
        }
        localStorage.setItem('fc_game_chats', JSON.stringify(localGameChats));
      } catch (e) {}
    }

    // Sync cloud player rating notifications
    const ratingEvs = allEvs.filter((ev) => ev.event_name === 'player_endorsed' && ev.properties);
    if (ratingEvs.length > 0) {
      try {
        const localNotifs = JSON.parse(localStorage.getItem('fc_rating_notifs') || '[]');
        for (const ev of ratingEvs) {
          const p = ev.properties;
          if (!localNotifs.some((n) => n.id === ev.id || (n.timestamp === (ev.created_at || p.created_at) && n.statKey === p.stat))) {
            localNotifs.unshift({
              id: ev.id || 'rn_' + Math.random().toString(36).substr(2, 6),
              ratedPlayer: p.player_name || 'Player',
              rater: p.endorsed_by || 'Community Player',
              statKey: p.stat || 'pac',
              statLabel: (p.stat || 'PAC').toUpperCase(),
              time: new Date(ev.created_at || p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              timestamp: ev.created_at || p.created_at
            });
          }
        }
        localStorage.setItem('fc_rating_notifs', JSON.stringify(localNotifs.slice(0, 30)));
      } catch (e) {}
    }

    // Reconstruct & merge user-created custom venues / pitches
    if (window.venues) {
      const venueCreatedEvs = allEvs
        .filter((ev) => ev.event_name === 'venue_created' && ev.properties)
        .slice()
        .reverse();
      for (const ev of venueCreatedEvs) {
        const p = ev.properties;
        const vName = p.name;
        if (!vName) continue;
        const exists = venues.some((v) => v.name.toLowerCase() === vName.toLowerCase());
        if (!exists) {
          venues.push({
            im: p.im || 'venue1',
            id: venues.length,
            name: vName,
            area: p.area || 'Lagos',
            km: p.km || 2.5,
            rating: p.rating || 5.0,
            rev: p.rev || 1,
            from: +p.from || 25000,
            verified: Boolean(p.verified),
            fmts: Array.isArray(p.fmts) ? p.fmts : [p.fmt || '5-a-side'],
            fac: Array.isArray(p.fac) ? p.fac : ['Floodlights', 'Parking'],
            hours: p.hours || '07:00 – 23:00',
            policy: p.policy || 'Free cancellation up to 24 hours before kickoff.',
            deposit: true,
            pitches: p.pitches || [{ n: 'Main Pitch', f: p.fmt || '5-a-side', p: +p.from || 25000 }],
            creator_id: p.creator_id || ev.user_contact || '',
            creator_email: p.creator_email || ev.user_contact || '',
            isMine: Boolean(authEmail && (p.creator_email === authEmail || ev.user_contact === authEmail))
          });
        }
      }
      try {
        const locVenues = JSON.parse(localStorage.getItem('fc_custom_venues') || '[]');
        for (const lv of locVenues) {
          if (!lv || !lv.name) continue;
          const exists = venues.some((v) => v.name.toLowerCase() === lv.name.toLowerCase());
          if (!exists) {
            lv.id = venues.length;
            venues.push(lv);
          }
        }
      } catch (e) {}
    }
  },

  async pullLiveRecords() {
    if (!this.isSupabaseConfigured() || this._isPulling) return;
    this._isPulling = true;
    const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
    const headers = {
      apikey: this.cfg.supabaseKey,
      Authorization: `Bearer ${this.cfg.supabaseKey}`
    };
    try {
      const tables = ['open_games', 'game_joins', 'app_events', 'users', 'bookings', 'ticket_orders', 'teams', 'event_submissions'];
      await Promise.all(
        tables.map(async (t) => {
          try {
            const rowLim = t === 'app_events' ? 500 : 150;
            const extraFilter = t === 'app_events' ? '&event_name=neq.competition_rules_doc' : '';
            const res = await fetch(`${baseUrl}/rest/v1/${t}?select=*${extraFilter}&order=created_at.desc&limit=${rowLim}`, {
              headers,
              cache: 'no-store'
            });
            if (res.ok) {
              const rows = await res.json();
              if (Array.isArray(rows)) {
                this.db[t] = rows;
              }
            }
          } catch (err) {}
        })
      );
      this.mergeLiveIntoUI();
      this.refreshActiveDeepLinkGame();
      this.persistLocal();

      // Guard UI render: do not disrupt active input focus, active modals/pickers, or creation flows
      const activeEl = document.activeElement;
      const isTyping = activeEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName);
      const hasModal = window.S && (S.modal || S.picker || S.sheet);
      const curScreen = (window.S && S.stack && S.stack.length > 0) ? S.stack[S.stack.length - 1].s : null;
      const isFormScreen = ['createGame', 'createTeam', 'createComp', 'createFixture', 'createEvent', 'createVenue', 'signin', 'onb', 'editProfile', 'resetPassword', 'editLineups'].includes(curScreen);

      if (!isTyping && !hasModal && !isFormScreen && typeof render === 'function') {
        render();
      }
    } catch (e) {
      console.warn('Supabase pull warning:', e);
    } finally {
      this._isPulling = false;
    }
  },

  refreshActiveDeepLinkGame() {
    if (!window.S || !S.stack || !S.stack.length) return;
    const topItem = S.stack[S.stack.length - 1];
    if (!topItem) return;
    if (topItem.s === 'game' && typeof findGame === 'function') {
      const found = findGame(topItem.a);
      if (found) topItem.a = found.id;
    } else if (topItem.s === 'match' && typeof findFixture === 'function') {
      const found = findFixture(topItem.a);
      if (found) topItem.a = found.id;
    } else if (topItem.s === 'event' && typeof findEvent === 'function') {
      const found = findEvent(topItem.a);
      if (found) topItem.a = found.id;
    } else if (topItem.s === 'comp' && typeof findComp === 'function') {
      const found = findComp(topItem.a);
      if (found) topItem.a = found.id;
    } else if (topItem.s === 'team' && typeof findTeam === 'function') {
      const found = findTeam(topItem.a);
      if (found) topItem.a = found.id;
    }
  },

  checkDeepLinkFullAlert() {
    if (!this.deepLinkGameId) return;
    const g = findGame(this.deepLinkGameId);
    this.deepLinkGameId = null;
    if (g && +g.left <= 0 && !(window.S && S.joined && S.joined[g.id])) {
      showFullSlotsModal(g);
    }
  },

  async syncAllLocalToSupabase() {
    if (!this.isSupabaseConfigured()) {
      toast('Enter your Supabase URL & Key first');
      return;
    }
    let count = 0;
    const tables = ['users', 'bookings', 'open_games', 'game_joins', 'ticket_orders', 'teams', 'event_submissions'];
    for (const t of tables) {
      for (const row of this.db[t] || []) {
        const copy = { ...row };
        const ok = await this.supabaseInsert(t, copy);
        if (ok) count++;
      }
    }
    showModal({
      title: 'Cloud Sync Complete!',
      sub: `Synced ${count} local record(s) to your Supabase project.`,
      meta: [
        ['Supabase URL', this.cfg.supabaseUrl],
        ['Records Synced', String(count)]
      ],
      primary: 'Done'
    });
  },

  exportCSV(table) {
    const rows = this.db[table] || [];
    if (!rows.length) {
      toast('No records in ' + table + ' yet');
      return;
    }
    const keys = Object.keys(rows[0]);
    const csvLines = [
      keys.join(','),
      ...rows.map((r) =>
        keys
          .map((k) => {
            const v = r[k] === undefined || r[k] === null ? '' : typeof r[k] === 'object' ? JSON.stringify(r[k]) : String(r[k]);
            return `"${v.replace(/"/g, '""')}"`;
          })
          .join(',')
      )
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `football-community-${table}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Downloaded ' + table + '.csv');
  },

  currentScreenName() {
    if (!window.S) return 'home';
    const cur = S.stack && S.stack[S.stack.length - 1];
    return cur ? cur.s : S.tab || 'home';
  },

  registerPWA() {
    if ('serviceWorker' in navigator) {
      let hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !window._swReloading) {
          window._swReloading = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker
        .register('./sw.js?v=42', { updateViaCache: 'none' })
        .then((reg) => {
          this.swReady = true;
          if (reg && typeof reg.update === 'function') reg.update();
        })
        .catch(() => {});
    }
    window.addEventListener('hashchange', () => {
      this.handleUrlDeepLinks();
    });
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.deferredPWAPrompt = e;
    });
  },

  handleUrlDeepLinks() {
    try {
      const hash = window.location.hash || '';
      const params = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(hash.replace(/^#/, ''));

      // 0a. Handle expired or invalid Supabase email links gracefully
      const authError = hashParams.get('error') || params.get('error') || '';
      const authErrorDesc = hashParams.get('error_description') || params.get('error_description') || '';
      if (authError) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title || 'Football Community', window.location.pathname || '/');
        }
        if (window.S) {
          S.authErr =
            authErrorDesc.replace(/\+/g, ' ') ||
            'This email link has expired or was already used. Enter your email below and tap "Reset it" for a fresh link.';
          S.stack = [{ s: 'signin' }];
        }
        if (typeof render === 'function') render();
        return;
      }

      // 0b. Check for password recovery redirect (#access_token=...&type=recovery, ?token_hash=...&type=recovery, or ?reset=...)
      const linkType = hashParams.get('type') || params.get('type') || '';
      const tokenHash = params.get('token_hash') || hashParams.get('token_hash') || '';
      if (linkType === 'recovery' || params.has('reset')) {
        const recToken = hashParams.get('access_token') || params.get('access_token') || '';
        const jwtEmail = decodeJwtEmail(recToken);
        const recEmail = (
          params.get('email') ||
          hashParams.get('email') ||
          jwtEmail ||
          (window.S && S.user && S.user.email) ||
          ''
        )
          .trim()
          .toLowerCase();

        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title || 'Football Community', window.location.pathname || '/');
        }

        if (recToken) {
          this.recoveryToken = recToken;
          if (!recEmail && this.isSupabaseConfigured()) {
            const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
            fetch(`${baseUrl}/auth/v1/user`, {
              headers: { apikey: this.cfg.supabaseKey, Authorization: `Bearer ${recToken}` }
            })
              .then((r) => (r.ok ? r.json() : null))
              .then((u) => {
                if (u && u.email && window.S) {
                  S.user.email = u.email;
                  S.resetForm = S.resetForm || { newPass: '', confirmPass: '', show1: false, show2: false };
                  S.resetForm.email = u.email;
                  if (typeof render === 'function') render();
                }
              })
              .catch(() => {});
          }
        } else if (tokenHash && this.isSupabaseConfigured()) {
          const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
          fetch(`${baseUrl}/auth/v1/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', apikey: this.cfg.supabaseKey },
            body: JSON.stringify({ token_hash: tokenHash, type: 'recovery' })
          })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
              if (data && data.access_token) {
                this.recoveryToken = data.access_token;
                const verifiedEmail = (data.user && data.user.email) || decodeJwtEmail(data.access_token) || '';
                if (verifiedEmail && window.S) {
                  S.user.email = verifiedEmail;
                  S.resetForm = S.resetForm || { newPass: '', confirmPass: '', show1: false, show2: false };
                  S.resetForm.email = verifiedEmail;
                  if (typeof render === 'function') render();
                }
              }
            })
            .catch(() => {});
        }

        if (window.S) {
          S.authErr = null;
          if (recEmail) S.user.email = recEmail;
          S.resetForm = {
            email: recEmail,
            token: params.get('reset') || recToken || tokenHash || 'email_link',
            newPass: '',
            confirmPass: '',
            show1: false,
            show2: false
          };
          S.stack = [{ s: 'resetPassword' }];
        }
        if (typeof render === 'function') render();
        return;
      }

      // 0c. Handle signup confirmation / OAuth Google redirect (#access_token=...)
      const signupToken = hashParams.get('access_token') || '';
      if (signupToken && linkType !== 'recovery') {
        const refreshTok = hashParams.get('refresh_token') || '';
        const hasProviderToken = hashParams.has('provider_token');
        let oauthPending = '';
        try {
          oauthPending = localStorage.getItem('fc_oauth_pending') || '';
          localStorage.removeItem('fc_oauth_pending');
        } catch (e) {}
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title || 'Football Community', window.location.pathname || '/');
        }
        if (this.isSupabaseConfigured()) {
          const baseUrl = this.cfg.supabaseUrl.replace(/\/+$/, '');
          fetch(`${baseUrl}/auth/v1/user`, {
            headers: { apikey: this.cfg.supabaseKey, Authorization: `Bearer ${signupToken}` }
          })
            .then((r) => (r.ok ? r.json() : null))
            .then((u) => {
              if (u && u.id) {
                this.applyAuthSession({ access_token: signupToken, refresh_token: refreshTok, user: u }, false);
                const em = String(u.email || '').toLowerCase();
                const isGoogleOAuth =
                  oauthPending === 'google' ||
                  hasProviderToken ||
                  (u.app_metadata && u.app_metadata.provider === 'google');
                let hasPw = false;
                try {
                  hasPw =
                    Boolean(localStorage.getItem('fc_oauth_pw_set_' + em)) ||
                    (this.db.app_events || []).some(
                      (ev) => ev.event_name === 'user_password_updated' && String(ev.user_contact || '').toLowerCase() === em
                    );
                } catch (e) {}
                if (isGoogleOAuth) {
                  try {
                    localStorage.setItem('fc_oauth_user_' + em, 'google');
                  } catch (e) {}
                }
                if (isGoogleOAuth && !hasPw && window.S) {
                  S.oauthPwForm = {
                    email: em,
                    name: S.user.name || (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || '',
                    newPass: '',
                    confirmPass: '',
                    show1: false,
                    show2: false
                  };
                  S.stack = [{ s: 'setOAuthPassword' }];
                  if (typeof toast === 'function') toast('Gmail synced! Add a password for future sign-ins.');
                } else {
                  if (window.S) {
                    S.stack = [];
                    S.tab = 'home';
                  }
                  if (typeof toast === 'function') {
                    toast(isGoogleOAuth ? 'Signed in with Google ⚽' : 'Email confirmed! Welcome to Football Community ⚽');
                  }
                }
                if (typeof render === 'function') render();
              }
            })
            .catch(() => {});
        }
        return;
      }

      // 1. Short IDs OR legacy encoded payloads (?g= game, ?m= match, ?e= event, ?c= comp, ?t= team, ?v= venue, ?p= player)
      if (params.has('g')) {
        const rawG = params.get('g');
        if (rawG && rawG.length > 24) {
          try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(rawG))));
            if (decoded && decoded.title) {
              const existingIdx = games.findIndex((x) => String(x.id) === String(decoded.id));
              if (existingIdx >= 0) games[existingIdx] = { ...games[existingIdx], ...decoded };
              else games.unshift(decoded);
              this.deepLinkGameId = decoded.id;
              S.stack = [{ s: 'game', a: decoded.id }];
              render();
              return;
            }
          } catch (err) {}
        }
        if (rawG) {
          this.deepLinkGameId = rawG;
          S.stack = [{ s: 'game', a: rawG }];
          render();
          return;
        }
      }
      if (params.has('m')) {
        const rawM = params.get('m');
        if (rawM && rawM.length > 24) {
          try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(rawM))));
            if (decoded && decoded.h) {
              const existingIdx = fixtures.findIndex((x) => String(x.id) === String(decoded.id));
              if (existingIdx >= 0) fixtures[existingIdx] = { ...fixtures[existingIdx], ...decoded };
              else fixtures.unshift(decoded);
              S.stack = [{ s: 'match', a: decoded.id }];
              render();
              return;
            }
          } catch (err) {}
        }
        if (rawM) {
          S.stack = [{ s: 'match', a: rawM }];
          render();
          return;
        }
      }
      if (params.has('e')) {
        const rawE = params.get('e');
        if (rawE && rawE.length > 24) {
          try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(rawE))));
            if (decoded && decoded.title) {
              const existingIdx = events.findIndex((x) => String(x.id) === String(decoded.id));
              if (existingIdx >= 0) events[existingIdx] = { ...events[existingIdx], ...decoded };
              else events.unshift(decoded);
              S.stack = [{ s: 'event', a: decoded.id }];
              render();
              return;
            }
          } catch (err) {}
        }
        if (rawE) {
          S.stack = [{ s: 'event', a: rawE }];
          render();
          return;
        }
      }
      if (params.has('c')) {
        const rawC = params.get('c');
        if (rawC && rawC.length > 24) {
          try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(rawC))));
            if (decoded && decoded.name) {
              const existingIdx = comps.findIndex((x) => String(x.id) === String(decoded.id));
              if (existingIdx >= 0) comps[existingIdx] = { ...comps[existingIdx], ...decoded };
              else comps.unshift(decoded);
              S.stack = [{ s: 'comp', a: decoded.id }];
              render();
              return;
            }
          } catch (err) {}
        }
        if (rawC) {
          S.stack = [{ s: 'comp', a: rawC }];
          render();
          return;
        }
      }
      if (params.has('t')) {
        const rawT = params.get('t');
        if (rawT) {
          S.stack = [{ s: 'team', a: rawT }];
          render();
          return;
        }
      }
      if (params.has('v')) {
        const vId = +params.get('v') || 0;
        S.stack = [{ s: 'venue', a: vId }];
        render();
        return;
      }

      if (params.has('p')) {
        const rawP = params.get('p');
        if (rawP && rawP.length > 32) {
          try {
            const decoded = JSON.parse(decodeURIComponent(escape(atob(rawP))));
            if (decoded && decoded.n) {
              const existingIdx = players.findIndex((x) => x.n.toLowerCase() === String(decoded.n).toLowerCase());
              if (existingIdx >= 0) players[existingIdx] = { ...players[existingIdx], ...decoded };
              else players.unshift(decoded);
              if (decoded.card) {
                try {
                  const saved = JSON.parse(localStorage.getItem('fc_player_cards') || '{}');
                  saved[String(decoded.n).toLowerCase()] = { ...(saved[String(decoded.n).toLowerCase()] || {}), ...decoded.card };
                  localStorage.setItem('fc_player_cards', JSON.stringify(saved));
                } catch (e) {}
              }
              S.stack = [{ s: 'player', a: decoded.n }];
              render();
              return;
            }
          } catch (err) {}
        }
        if (rawP) {
          S.stack = [{ s: 'player', a: rawP }];
          render();
          return;
        }
      }

      if (params.has('admin') || window.location.hash === '#admin') {
        S.stack = [{ s: 'admin' }];
        render();
      } else if (params.has('player')) {
        const rawName = params.get('player');
        S.stack = [{ s: 'player', a: rawName }];
        render();
      } else if (params.has('comp')) {
        const rawId = params.get('comp');
        S.stack = [{ s: 'comp', a: rawId }];
        render();
      } else if (params.has('game')) {
        const rawId = params.get('game');
        this.deepLinkGameId = rawId;
        S.stack = [{ s: 'game', a: rawId }];
        render();
      } else if (params.has('venue')) {
        const id = +params.get('venue') || 0;
        S.stack = [{ s: 'venue', a: id }];
        render();
      } else if (params.has('event')) {
        const rawId = params.get('event');
        S.stack = [{ s: 'event', a: rawId }];
        render();
      } else if (params.has('match')) {
        const rawId = params.get('match');
        S.stack = [{ s: 'match', a: rawId }];
        render();
      } else if (params.has('team')) {
        const rawId = params.get('team');
        S.stack = [{ s: 'team', a: rawId }];
        render();
      } else if (params.has('screen')) {
        const sc = params.get('screen');
        if (SC[sc]) {
          S.stack = [{ s: sc }];
          render();
        }
      } else if (params.has('tab')) {
        const tb = params.get('tab');
        S.stack = [];
        S.tab = tb;
        if (params.has('sub')) S.sub[tb] = params.get('sub');
        render();
      }
    } catch (e) {}
  }
};

window.FCData = FCData;

/* ===== Full Slots Modal Helper ===== */
window.showFullSlotsModal = function (g) {
  const v = (window.venues && venues[g.v]) || venues[0];
  const vName = g.venueName || v.name;
  showModal({
    title: 'Game Slots Full!',
    sub: `All ${g.need} player slots for "${g.title}" have been filled. Check out other open games available near you.`,
    icon: 'users',
    tone: 'warn',
    meta: [
      ['Game', g.title],
      ['Status', `Full (${g.need} of ${g.need} players)`],
      ['Venue', vName + ' · ' + g.pitch]
    ],
    primary: 'Check Other Open Games',
    primaryFn: () => {
      S.stack = [];
      S.tab = 'explore';
      S.sub.explore = 'Open Games';
    },
    secondary: 'Close'
  });
};

/* ===== PWA Install Helper ===== */
window.installPWA = async function () {
  FCData.captureAnalytics('pwa_install_clicked');
  if (window.deferredPWAPrompt) {
    window.deferredPWAPrompt.prompt();
    const { outcome } = await window.deferredPWAPrompt.userChoice;
    window.deferredPWAPrompt = null;
    if (outcome === 'accepted') {
      toast('App installed to your home screen!');
    }
    return;
  }
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  showModal({
    title: 'Add to Home Screen',
    sub: isIOS
      ? 'On iPhone/iPad Safari: tap the Share icon at the bottom of your screen, then tap "Add to Home Screen".'
      : 'Tap your browser menu (⋮) in the top corner and select "Install App" or "Add to Home Screen".',
    meta: [
      ['App Name', 'Football Community Lagos'],
      ['Size', '< 1 MB (Instant Load)'],
      ['Works Offline', 'Yes · Cached via PWA']
    ],
    primary: 'Got It'
  });
};

/* ===== Real Share & Deep Link Handler ===== */
window.shareVia = function (channel) {
  const it = S.shareItem || {
    type: 'Open Game',
    id: games[0].id,
    title: games[0].title,
    sub: (games[0].venueName || venues[games[0].v].name) + ' · ' + games[0].when,
    url: 'sazzy97.github.io/Football-Community/?game=' + encodeURIComponent(games[0].id)
  };
  const targetUrl = it.fullUrl || it.url;
  const fullUrl = 'https://' + targetUrl.replace(/^https?:\/\//, '');
  const displayUrl = 'https://' + it.url.replace(/^https?:\/\//, '');
  const shareText = `⚽ ${it.title} (${it.type})\n📍 ${it.sub}\n🏷️ ${it.tag || ''}\n👉 Join here: ${fullUrl}`;

  FCData.record('app_events', {}, 'content_shared', {
    channel,
    item_type: it.type,
    item_title: it.title,
    url: displayUrl
  });

  if (channel === 'Copy Link') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
    showModal({
      title: 'Link Copied!',
      sub: 'The live share link is on your clipboard and ready to paste in WhatsApp or anywhere.',
      meta: [
        ['Item', it.title],
        ['Details', it.sub],
        ['Link', displayUrl]
      ],
      primary: 'Done'
    });
    return;
  }

  if (channel === 'WhatsApp') {
    window.open('https://wa.me/?text=' + encodeURIComponent(shareText), '_blank');
  } else if (channel === 'Telegram') {
    window.open('https://t.me/share/url?url=' + encodeURIComponent(fullUrl) + '&text=' + encodeURIComponent(shareText), '_blank');
  } else if (channel === 'X / Post') {
    window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareText), '_blank');
  } else if (channel === 'More' && navigator.share) {
    navigator.share({ title: it.title, text: shareText, url: fullUrl }).catch(() => {});
    return;
  }

  showModal({
    title: 'Shared via ' + channel + '!',
    sub: 'Your live ' + it.type.toLowerCase() + ' link has been prepared for ' + channel + '.',
    meta: [
      ['Shared', it.title],
      ['Channel', channel],
      ['Link', displayUrl]
    ],
    primary: 'Done'
  });
};

/* ===== Join Open Game Flow (Free -> Permit Code, Paid -> Checkout -> Permit Code) ===== */
window.joinOpenGame = function (id) {
  if (typeof window.requireAuth === 'function' && !window.requireAuth('join an open game')) return;
  const g = findGame(id);
  if (!g) return;

  // If already joined, take them straight to their Permit Code screen
  if (S.joined && S.joined[g.id]) {
    go('gamePass', g.id);
    return;
  }

  // If slots are full, show Full Slots modal directing to other open games
  if (+g.left <= 0) {
    showFullSlotsModal(g);
    return;
  }

  const isFree = !g.price || +g.price === 0;
  if (isFree) {
    completeGameJoin(g.id, 'Free Entry');
  } else {
    go('gamePay', g.id);
  }
};

window.completeGameJoin = function (id, paymentNote) {
  const g = findGame(id);
  if (!g) return;
  const v = (window.venues && venues[g.v >= 0 ? g.v : 0]) || venues[0];
  const vName = g.venueName || v.name;
  const playerContact = ((S.authUser && S.authUser.email) || S.user.email || '').trim();
  const playerName = (S.user.name || (playerContact ? playerContact.split('@')[0] : 'Player')).trim();

  S.permits = S.permits || {};
  const permitCode = S.permits[g.id] || 'FCP-' + Math.floor(100000 + Math.random() * 900000);
  S.permits[g.id] = permitCode;

  if (!S.joined[g.id] && +g.left > 0) {
    g.left = Math.max(0, +g.left - 1);
  }
  S.joined[g.id] = true;
  FCData.persistLocal();

  FCData.record(
    'game_joins',
    {
      game_title: g.title,
      venue_name: vName + ' · ' + g.pitch,
      match_when: g.when,
      player_name: playerName,
      player_contact: playerContact,
      price_ngn: +g.price || 0,
      status: g.approval ? 'pending_approval' : 'confirmed'
    },
    'open_game_joined',
    {
      game_id: String(g.id),
      game_title: g.title,
      venue: vName,
      player_name: playerName,
      player_contact: playerContact,
      price_ngn: +g.price || 0,
      permit_code: permitCode,
      payment_note: paymentNote || ''
    }
  );

  // Navigate to Permit Code Success Screen
  const topCur = S.stack[S.stack.length - 1];
  if (topCur && (topCur.s === 'gamePay' || topCur.s === 'processing')) {
    S.stack.pop();
  }
  S.stack.push({ s: 'gamePass', a: g.id });
  render();
};

window.leaveOpenGame = function (id) {
  const g = findGame(id);
  if (!g || !(S.joined && S.joined[g.id])) return;
  const v = (window.venues && venues[g.v >= 0 ? g.v : 0]) || venues[0];
  const vName = g.venueName || v.name;
  showModal({
    title: 'Leave this open game?',
    sub: `Your player slot in "${g.title}" will be released so another player can join.`,
    icon: 'logout',
    tone: 'warn',
    danger: true,
    meta: [
      ['Game', g.title],
      ['Venue', vName + ' · ' + g.pitch],
      ['When', g.when]
    ],
    primary: 'Yes, Release My Slot',
    secondary: 'Keep My Spot',
    primaryFn: async () => {
      const playerContact = ((S.authUser && S.authUser.email) || S.user.email || '').trim();
      const playerName = (S.user.name || (playerContact ? playerContact.split('@')[0] : 'Player')).trim();
      const oldPermit = (S.permits && S.permits[g.id]) || '';
      delete S.joined[g.id];
      if (S.permits) delete S.permits[g.id];
      g.left = Math.min(+g.need || 10, (+g.left || 0) + 1);
      FCData.persistLocal();

      const payload = {
        game_id: String(g.id),
        game_title: g.title,
        venue: vName,
        player_name: playerName,
        player_contact: playerContact,
        permit_code: oldPermit,
        slots_left: g.left
      };
      const ts = new Date().toISOString();
      FCData.db.app_events.unshift({
        event_name: 'open_game_left',
        screen: 'game',
        user_contact: playerContact,
        properties: payload,
        created_at: ts
      });
      FCData.persistLocal();
      FCData.captureAnalytics('open_game_left', payload);

      if (FCData.isSupabaseConfigured()) {
        const baseUrl = FCData.cfg.supabaseUrl.replace(/\/+$/, '');
        Promise.all([
          FCData.supabaseInsert('app_events', {
            event_name: 'open_game_left',
            screen: 'game',
            user_contact: playerContact,
            properties: payload
          }),
          fetch(`${baseUrl}/rest/v1/open_games?id=eq.${encodeURIComponent(g.id)}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              apikey: FCData.cfg.supabaseKey,
              Authorization: `Bearer ${FCData.cfg.supabaseKey}`,
              Prefer: 'return=minimal'
            },
            body: JSON.stringify({ slots_left: +g.left })
          }).catch(() => {})
        ]);
      }

      const topCur = S.stack && S.stack[S.stack.length - 1];
      if (topCur && topCur.s === 'gamePass') {
        S.stack.pop();
      }
      toast('You left the game and released your slot');
      render();
    }
  });
};

window.payForGameSlot = function (id) {
  const g = findGame(id);
  if (!g) return;
  if (+g.left <= 0 && !(S.joined && S.joined[g.id])) {
    showFullSlotsModal(g);
    return;
  }
  go('processing');
  setTimeout(() => {
    const cur = S.stack[S.stack.length - 1];
    if (cur && cur.s === 'processing') {
      completeGameJoin(g.id, 'Paid · ' + N(g.price));
    }
  }, 1400);
};

/* ===== Paid Game Checkout Screen (SC.gamePay) ===== */
SC.gamePay = (id) => {
  const g = findGame(id);
  const v = (window.venues && venues[g.v]) || venues[0];
  const vName = g.venueName || v.name;
  const fee = +g.price || 2500;
  const method = S.gpayMethod || 'card';
  const methods = [
    ['card', 'Debit Card / Paystack Checkout', 'Instant verification & permit code issuance'],
    ['transfer', 'Instant Bank Transfer / USSD', 'Pay via Nigerian bank transfer or USSD code']
  ];
  return `${hdr('Confirm & pay slot')}
    <div class="card">
      <div class="row sp"><span class="tag gold">${g.fmt}</span><span class="tag ok">${g.left} slot${g.left === 1 ? '' : 's'} left</span></div>
      <div class="b" style="font-size:18px;margin-top:8px">${g.title}</div>
      <div class="sub small" style="margin-top:2px">${vName} · ${g.pitch}</div>
      <div class="kv" style="margin-top:10px"><span class="muted">Date &amp; time</span><b>${g.when}</b></div>
      <div class="kv"><span class="muted">Organiser</span><b>${g.org}</b></div>
      <div class="kv"><span class="muted">Player</span><b>${S.user.name}</b></div>
      <div class="kv"><span class="muted">Slot fee per player</span><b>${N(fee)}</b></div>
    </div>
    <h2 class="sec">Select payment method</h2>
    <div class="list">
      ${methods
        .map(
          (m) => `<div class="opt ${method === m[0] ? 'on' : ''}" onclick="S.gpayMethod='${m[0]}';render()">
            <div class="radio"></div>
            <div class="grow"><b>${m[1]}</b><div class="sub small">${m[2]}</div></div>
          </div>`
        )
        .join('')}
    </div>
    <div class="note" style="margin-top:14px">Your unique player permit code will be generated immediately after payment verification.</div>
    <div style="margin-top:20px">
      <button class="btn" onclick="payForGameSlot('${g.id}')">Pay ${N(fee)} &amp; Get Permit Code</button>
    </div>`;
};

/* ===== Game Join Success & Permit Code Screen (SC.gamePass) ===== */
SC.gamePass = (id) => {
  const g = findGame(id);
  const v = (window.venues && venues[g.v >= 0 ? g.v : 0]) || venues[0];
  const vName = g.venueName || v.name;
  const isFree = !g.price || +g.price === 0;
  S.permits = S.permits || {};
  if (!S.permits[g.id]) {
    S.permits[g.id] = 'FCP-' + Math.floor(100000 + Math.random() * 900000);
  }
  const code = S.permits[g.id];
  return `${hdr('Player entry permit', `<button class="round" onclick="openShare('game','${g.id}')">${ic('share')}</button>`)}
    <div style="text-align:center;padding-top:6px">
      <div class="modal-ico" style="margin:0 auto 14px">${ic('check')}</div>
      <h1>${g.approval ? 'Join Request & Permit Ready' : 'You’re In! Spot Confirmed'}</h1>
      <p class="sub" style="margin:6px 0 18px">Present this permit code to the game organiser (${g.org}) when you arrive at the pitch.</p>
    </div>
    <div class="card" style="text-align:center;border:2px dashed var(--brand);background:var(--surface)">
      <span class="tag gold">PLAYER ENTRY PERMIT</span>
      <div style="font-size:28px;font-weight:800;letter-spacing:2px;margin:10px 0 4px;color:var(--brand)">${code}</div>
      <div class="small muted">Verified Player Pass · ${S.user.name}</div>
      <div style="margin:14px auto;width:116px;height:116px;border-radius:16px;background:var(--surface2);display:grid;place-items:center;color:var(--text)">
        <svg viewBox="0 0 24 24" style="width:82px;height:82px" fill="none" stroke="currentColor" stroke-width="1.4">${P.qr}</svg>
      </div>
      <button class="btn sm ghost" style="margin:0 auto" onclick="navigator.clipboard&&navigator.clipboard.writeText('${code}');toast('Permit code ${code} copied!')">Copy Permit Code</button>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="kv"><span class="muted">Game</span><b>${g.title}</b></div>
      <div class="kv"><span class="muted">Venue &amp; Pitch</span><b>${vName} · ${g.pitch}</b></div>
      <div class="kv"><span class="muted">Date &amp; Time</span><b>${g.when}</b></div>
      <div class="kv"><span class="muted">Format</span><b>${g.fmt}</b></div>
      <div class="kv"><span class="muted">Entry Status</span><span class="tag ok">${isFree ? 'Free · Confirmed' : 'Paid · ' + N(g.price)}</span></div>
    </div>
    <div class="col" style="margin-top:18px">
      <button class="btn" onclick="openShare('game','${g.id}')">${ic('share')}Invite &amp; Share Game</button>
      <button class="btn ghost" onclick="S.sub.activity='Games Joined';S.stack=[];S.tab='activity';render()">View in My Activity</button>
      <button class="btn sm ghost" style="color:var(--bad)" onclick="leaveOpenGame('${g.id}')">Leave Game (Release Slot)</button>
    </div>`;
};

/* ===== Owner Data & Cloud Setup Screen (SC.admin) ===== */
SC.admin = () => {
  const sbOk = FCData.isSupabaseConfigured();
  const phOk = FCData.isPostHogConfigured();
  const k = FCData.adminTab || 'Overview';
  const db = FCData.db;

  const tabs = ['Overview', 'Live Records', 'Cloud Keys', 'SQL Setup'];
  const tabBar = `<div class="tabs">${tabs
    .map((t) => `<button class="${k === t ? 'on' : ''}" onclick="FCData.adminTab='${t}';render()">${t}</button>`)
    .join('')}</div>`;

  let content = '';
  if (k === 'Overview') {
    const rsvpCount = (db.app_events || []).filter((e) => e.event_name === 'fixture_rsvp_going').length;
    const verifiedCount = (db.app_events || []).filter((e) => e.event_name === 'fixture_attendance_verified').length;
    content = `
      <div class="card">
        <div class="row sp"><span class="muted small">Supabase Database &amp; Auth</span><span class="tag ${sbOk ? 'ok' : 'warn'}">${sbOk ? 'Connected ✓' : 'Local Mode'}</span></div>
        <div class="row sp" style="margin-top:8px"><span class="muted small">Signed-In Account</span><span class="tag ${window.S && S.authUser ? 'ok' : 'warn'}">${window.S && S.authUser ? S.authUser.email : 'Guest'}</span></div>
        <div class="row sp" style="margin-top:8px"><span class="muted small">PostHog Analytics &amp; Replays</span><span class="tag ${phOk ? 'ok' : 'warn'}">${phOk ? 'Active ✓' : 'Add Key'}</span></div>
        <div class="row sp" style="margin-top:8px"><span class="muted small">PWA Home Screen Support</span><span class="tag ok">Active ✓</span></div>
      </div>
      <div class="stat-grid">
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='users';render()"><b>${db.users.length}</b><small>Signups</small></div>
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='bookings';render()"><b>${db.bookings.length}</b><small>Bookings</small></div>
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='open_games';render()"><b>${db.open_games.length}</b><small>Games Created</small></div>
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='game_joins';render()"><b>${db.game_joins.length}</b><small>Game Joins</small></div>
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='app_events';render()"><b>${rsvpCount}</b><small>"I'll Be There"</small></div>
        <div class="stat-box" onclick="FCData.adminTab='Live Records';FCData.adminTable='app_events';render()"><b>${verifiedCount}</b><small>At Pitch ✓</small></div>
      </div>
      <div class="card">
        <div class="b">Where do I see all my data?</div>
        <div class="sub small" style="margin-top:6px">
          1. <b>Right here in Live Records:</b> Every signup, pitch booking, game creation, and ticket order is stored immediately and can be exported to Excel/CSV.<br>
          2. <b>Supabase Table Editor:</b> Connected to your live Supabase database.<br>
          3. <b>PostHog Dashboard:</b> Recording live events and user journeys.
        </div>
        <div class="col" style="margin-top:12px">
          <button class="btn sm" onclick="FCData.pullLiveRecords().then(()=>toast('Synced from Supabase'))">Refresh Live Data</button>
          <button class="btn sm ghost" onclick="FCData.syncAllLocalToSupabase()">Push Local to Cloud</button>
        </div>
      </div>`;
  } else if (k === 'Live Records') {
    const tbls = [
      ['open_games', 'Games'],
      ['event_submissions', 'Fixtures & Events'],
      ['game_joins', 'Joins'],
      ['bookings', 'Bookings'],
      ['users', 'Users'],
      ['ticket_orders', 'Tickets'],
      ['teams', 'Teams'],
      ['app_events', 'Activity Log']
    ];
    const curT = FCData.adminTable || 'open_games';
    const list = db[curT] || [];
    content = `
      <div class="hscroll">${tbls
        .map((t) => `<button class="chip ${curT === t[0] ? 'on' : ''}" onclick="FCData.adminTable='${t[0]}';render()">${t[1]} (${(db[t[0]] || []).length})</button>`)
        .join('')}</div>
      <div class="row sp" style="margin:6px 0 12px">
        <span class="small muted"><b>${list.length}</b> record(s) captured</span>
        <button class="btn sm ghost" onclick="FCData.exportCSV('${curT}')">Download CSV</button>
      </div>
      ${
        list.length === 0
          ? `<div class="card" style="text-align:center;padding:24px"><div class="b">No ${curT} records yet</div><div class="sub small" style="margin-top:4px">Try completing onboarding, booking a pitch, or creating a game to see live data appear here immediately!</div></div>`
          : `<div class="list">${list
              .slice(0, 25)
              .map(
                (r) => `<div class="card small">${Object.entries(r)
                  .slice(0, 6)
                  .map(([key, val]) => `<div class="kv" style="padding:5px 0"><span class="muted">${key}</span><b style="text-align:right;max-width:190px;overflow:hidden;text-overflow:ellipsis">${typeof val === 'object' ? JSON.stringify(val) : val}</b></div>`)
                  .join('')}</div>`
              )
              .join('')}</div>`
      }`;
  } else if (k === 'Cloud Keys') {
    const targetEmail = (window.S && S.authUser && S.authUser.email) || (window.S && S.user && S.user.email) || '';
    content = `
      <div class="note" style="margin-bottom:14px">Enter your project keys from <b>supabase.com/dashboard</b>, <b>posthog.com</b>, and <b>resend.com</b> for automated Gmail delivery.<br><br><b>⚠️ Important for Password Reset &amp; Confirmation Emails:</b> In your Supabase Dashboard → <b>Authentication → URL Configuration</b>, set <b>Site URL</b> to <code>${getLiveAppBaseUrl()}</code> and add <code>${getLiveAppBaseUrl()}/**</code> under <b>Redirect URLs</b> so email links open your live app instead of localhost.</div>
      <div class="field">Supabase Project URL<input id="cfg_sb_url" value="${FCData.cfg.supabaseUrl}" placeholder="https://xyzcompany.supabase.co"></div>
      <div class="field">Supabase Anon Public Key<input id="cfg_sb_key" value="${FCData.cfg.supabaseKey}" placeholder="sb_publishable_..."></div>
      <div class="field">PostHog Project API Key<input id="cfg_ph_key" value="${FCData.cfg.posthogKey}" placeholder="phc_xxxxxxxxxxxxxxxxxxxxxxxx"></div>
      <div class="field">PostHog Host<input id="cfg_ph_host" value="${FCData.cfg.posthogHost}" placeholder="https://us.i.posthog.com"></div>
      <div class="field">Resend API Key (for Gmail Welcome Emails)<input id="cfg_resend_key" value="${FCData.cfg.resendKey || ''}" placeholder="re_xxxxxxxxxxxxxxxxxxxx"></div>
      <div class="col" style="gap:10px;margin-top:14px">
        <button class="btn" onclick="saveCloudConfigUI()">Save &amp; Connect Cloud</button>
        <button class="btn sm" onclick="testWelcomeEmailUI('${targetEmail}')">✉️ Send Test Welcome Email to ${targetEmail || 'My Email'}</button>
        <button class="btn sm ghost" onclick="FCData.pullLiveRecords().then(()=>{toast('Refreshed from Supabase');render()})">Refresh Data from Supabase</button>
      </div>`;
  } else if (k === 'SQL Setup') {
    const sqlText = `-- Paste in Supabase -> SQL Editor -> New Query -> Run
create table if not exists public.users (id uuid default gen_random_uuid() primary key, full_name text, email_or_phone text, location_cluster text, formats text[], positions text[], experience text, availability text[], created_at timestamptz default now());
create table if not exists public.bookings (id uuid default gen_random_uuid() primary key, booking_ref text, user_name text, user_contact text, venue_name text, pitch_name text, format text, booking_date text, booking_time text, amount_ngn integer, payment_option text, status text, created_at timestamptz default now());
create table if not exists public.open_games (id uuid default gen_random_uuid() primary key, title text, organiser_name text, organiser_contact text, venue_name text, pitch_name text, match_when text, format text, players_needed integer, slots_left integer, price_ngn integer, skill_level text, requires_approval boolean, created_at timestamptz default now());
create table if not exists public.game_joins (id uuid default gen_random_uuid() primary key, game_title text, venue_name text, match_when text, player_name text, player_contact text, price_ngn integer, status text, created_at timestamptz default now());
create table if not exists public.ticket_orders (id uuid default gen_random_uuid() primary key, ticket_ref text, event_title text, venue_name text, buyer_name text, buyer_contact text, quantity integer, total_ngn integer, created_at timestamptz default now());
create table if not exists public.teams (id uuid default gen_random_uuid() primary key, team_name text, location text, format text, owner_name text, owner_contact text, created_at timestamptz default now());
create table if not exists public.event_submissions (id uuid default gen_random_uuid() primary key, event_name text, category text, venue text, event_date text, event_time text, submitted_by text, status text, created_at timestamptz default now());
create table if not exists public.app_events (id uuid default gen_random_uuid() primary key, event_name text, screen text, user_contact text, properties jsonb, created_at timestamptz default now());`;
    content = `
      <div class="note" style="margin-bottom:12px">Copy this SQL and run it once inside your <b>Supabase Dashboard → SQL Editor</b> (full file also saved as <code>supabase-schema.sql</code> in the repo).</div>
      <div class="code-box" id="sql_schema_box">${sqlText}</div>
      <button class="btn" style="margin-top:14px" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('sql_schema_box').innerText);toast('SQL Schema copied to clipboard!')">Copy SQL Schema</button>`;
  }

  return `${hdr('Owner Data Hub')}${tabBar}${content}`;
};

window.saveCloudConfigUI = function () {
  const supabaseUrl = ($('cfg_sb_url') && $('cfg_sb_url').value.trim()) || '';
  const supabaseKey = ($('cfg_sb_key') && $('cfg_sb_key').value.trim()) || '';
  const posthogKey = ($('cfg_ph_key') && $('cfg_ph_key').value.trim()) || '';
  const posthogHost = ($('cfg_ph_host') && $('cfg_ph_host').value.trim()) || 'https://us.i.posthog.com';
  const resendKey = ($('cfg_resend_key') && $('cfg_resend_key').value.trim()) || '';
  FCData.saveConfig({ supabaseUrl, supabaseKey, posthogKey, posthogHost, resendKey });
  FCData.adminTab = 'Overview';
  render();
  showModal({
    title: 'Cloud Configuration Saved!',
    sub: 'Your Supabase, PostHog, and Email settings are active.',
    meta: [
      ['Supabase', supabaseUrl ? 'Configured ✓' : 'Local Mode'],
      ['PostHog', posthogKey ? 'Active ✓' : 'Not set'],
      ['Email Delivery', resendKey ? 'Resend API Active ✓' : 'Direct Dispatch Active ✓']
    ],
    primary: 'View Dashboard'
  });
};

window.testWelcomeEmailUI = async function (email) {
  const target = (email || (window.S && S.user && S.user.email) || '').trim();
  if (!target) {
    const entered = prompt('Enter your Gmail address to receive the test welcome email:');
    if (!entered) return;
    return window.testWelcomeEmailUI(entered);
  }
  toast('Sending test welcome email to ' + target + '...');
  const res = await FCData.sendWelcomeEmail(target, (window.S && S.user && S.user.name) || 'Player', {
    ovr: 85,
    posCode: 'CF',
    tier: 'Epic',
    location: 'Lekki & Iyana Ipaja, Lagos'
  });
  if (res && res.ok) {
    showModal({
      title: 'Welcome Email Sent! ✉️',
      sub: 'We dispatched a test welcome email to ' + target + '. Please check your inbox (and spam folder if checking for the first time).',
      meta: [
        ['Recipient', target],
        ['Platform', 'Football Community Lagos'],
        ['Subject', '⚽ Welcome to Football Community! Your Account is Live']
      ],
      primary: 'Done'
    });
  } else {
    toast('Could not send email: ' + ((res && res.error) || 'Please check email address.'));
  }
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => {
    FCData.init();
  });
} else {
  FCData.init();
}
