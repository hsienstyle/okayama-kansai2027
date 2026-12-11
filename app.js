// 2027 岡山進・關西出 9天8夜親子之旅 (6/26 ~ 7/4) 核心資料與互動邏輯
// 岡山住 4 晚 (6/26~6/30 Daiwa Roynet Hotel Okayama-Ekimae) ＋ 大阪住 4 晚 (6/30~7/4 ESLEAD Hotel Osaka Ebisu)

const STORAGE_KEY = "okayama_kansai_2027_v12";

// 內嵌扁平彩色 SVG 圖示庫（純離線、統一橘／藍／綠／紫主色系）
const FLAT_ICONS = {
  peach: `<svg viewBox="0 0 24 24" fill="none"><path d="M12.2 6.8C12.6 3.9 15.2 2.4 17.8 3.1C17.2 5.6 14.9 7.2 12.2 6.8Z" fill="#10B981"/><path d="M12 6.8C9.8 5.2 6.4 5.7 4.8 8.2C3.2 10.7 4 14.5 6.8 17.3C8.8 19.3 11 20.6 12 21.1C13 20.6 15.2 19.3 17.2 17.3C20 14.5 20.8 10.7 19.2 8.2C17.6 5.7 14.2 5.2 12 6.8Z" fill="#FB7185"/><path d="M12 6.8C14.2 5.2 17.6 5.7 19.2 8.2C20.8 10.7 20 14.5 17.2 17.3C15.2 19.3 13 20.6 12 21.1V6.8Z" fill="#FB923C"/><path d="M12 7.2C10.8 9.2 10.7 12.4 12 15.2" stroke="#FFF1F2" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  hourglass: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="2.5" width="14" height="2.6" rx="1.3" fill="#2563EB"/><rect x="5" y="18.9" width="14" height="2.6" rx="1.3" fill="#2563EB"/><path d="M7 5.1H17V7.4C17 9.4 15.6 11 13.7 12C15.6 13 17 14.6 17 16.6V18.9H7V16.6C7 14.6 8.4 13 10.3 12C8.4 11 7 9.4 7 7.4V5.1Z" fill="#DBEAFE"/><path d="M8.5 7.4H15.5C15.2 9.1 13.8 10.4 12 11.1C10.2 10.4 8.8 9.1 8.5 7.4Z" fill="#F59E0B"/><path d="M8.6 18.9H15.4V17.4C15.4 15.9 13.9 14.8 12 14.3C10.1 14.8 8.6 15.9 8.6 17.4V18.9Z" fill="#F97316"/></svg>`,
  party: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.2 19.8L8.4 8.2L15.8 15.6L4.2 19.8Z" fill="#F97316"/><path d="M6.8 12.6L11.4 17.2L8.4 18.3L5.7 15.6L6.8 12.6Z" fill="#FDE68A"/><circle cx="14.5" cy="6.2" r="1.8" fill="#2563EB"/><circle cx="19" cy="9.5" r="1.6" fill="#10B981"/><circle cx="18.2" cy="14.5" r="1.4" fill="#7C3AED"/><path d="M12.2 10.5C13.5 8.8 15.5 8.5 16.8 7.2" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5L14.2 9.3L21 11.5L14.2 13.7L12 20.5L9.8 13.7L3 11.5L9.8 9.3L12 2.5Z" fill="#F59E0B"/><path d="M18.2 3.5L19 6L21.5 6.8L19 7.6L18.2 10.1L17.4 7.6L14.9 6.8L17.4 6L18.2 3.5Z" fill="#38BDF8"/><circle cx="6.2" cy="18" r="1.6" fill="#F97316"/></svg>`,
  family: `<svg viewBox="0 0 24 24" fill="none"><circle cx="7.5" cy="7" r="2.6" fill="#2563EB"/><path d="M3.5 17.5C3.5 14.5 5.2 12.6 7.5 12.6C9.8 12.6 11.5 14.5 11.5 17.5V19H3.5V17.5Z" fill="#3B82F6"/><circle cx="16.5" cy="7.5" r="2.5" fill="#F97316"/><path d="M12.7 17.5C12.7 14.7 14.3 12.9 16.5 12.9C18.7 12.9 20.3 14.7 20.3 17.5V19H12.7V17.5Z" fill="#FB923C"/><circle cx="12" cy="11.2" r="2.1" fill="#10B981"/><path d="M8.8 19C8.8 16.7 10.1 15.2 12 15.2C13.9 15.2 15.2 16.7 15.2 19V20.5H8.8V19Z" fill="#34D399"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" fill="none"><path d="M21 5.5C21.5 6.4 20.8 7.8 19.6 8.7L15.2 11.6L16.3 19.2L14.2 20.5L11.4 14L7.7 16.3L8.2 19.3L6.6 20.3L5 17.2L2.1 15.5L3.6 14.4L6.3 14.6L9.7 11.6L4.5 7.4L6.5 6.1L13.1 8.6L17.4 5.7C18.7 4.8 20.4 4.6 21 5.5Z" fill="#2563EB"/><path d="M15.2 11.6L16.3 19.2L14.2 20.5L11.4 14L15.2 11.6Z" fill="#38BDF8"/><path d="M4.5 7.4L6.5 6.1L13.1 8.6L9.7 11.6L4.5 7.4Z" fill="#F97316"/></svg>`,
  planeRight: `<svg viewBox="0 0 24 24" fill="none"><path d="M21.5 12C21.5 13 20.4 13.7 19 13.7H14L10.3 20H8.1L10.3 13.7H6L4.2 16.2H2.5L3.7 12L2.5 7.8H4.2L6 10.3H10.3L8.1 4H10.3L14 10.3H19C20.4 10.3 21.5 11 21.5 12Z" fill="#2563EB"/><path d="M14 10.3L10.3 4H8.1L10.3 10.3H14Z" fill="#38BDF8"/><path d="M14 13.7L10.3 20H8.1L10.3 13.7H14Z" fill="#F97316"/></svg>`,
  planeTakeoff: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="18.5" width="18" height="2.4" rx="1.2" fill="#F97316"/><path d="M20.8 7.5C21.2 8.4 20.4 9.5 19.1 10.1L7.3 14.9C6.4 15.3 5.4 15.1 4.7 14.5L2.7 12.6L4.3 11.9L6.4 12.6L10.5 10.9L6.7 6.8L8.8 5.9L14.4 9.3L18.2 7.7C19.4 7.2 20.4 6.8 20.8 7.5Z" fill="#2563EB"/><path d="M6.7 6.8L8.8 5.9L14.4 9.3L10.5 10.9L6.7 6.8Z" fill="#38BDF8"/></svg>`,
  planeLanding: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="18.5" width="18" height="2.4" rx="1.2" fill="#10B981"/><path d="M20.3 14.6C20 15.5 18.8 15.7 17.5 15.2L5.6 11C4.7 10.7 4 9.9 3.8 9L3.2 6.3L4.9 6.9L6.3 8.8L10.4 10.3L9.9 4.8L12.1 5.6L14.5 11.7L18.4 13.1C19.6 13.5 20.6 13.9 20.3 14.6Z" fill="#0284C7"/><path d="M9.9 4.8L12.1 5.6L14.5 11.7L10.4 10.3L9.9 4.8Z" fill="#38BDF8"/></svg>`,
  hotel: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="17" rx="2.5" fill="#2563EB"/><rect x="6.5" y="2.5" width="11" height="3" rx="1.2" fill="#F97316"/><rect x="7" y="7.8" width="3" height="2.6" rx="0.6" fill="#FDE68A"/><rect x="14" y="7.8" width="3" height="2.6" rx="0.6" fill="#FDE68A"/><rect x="7" y="12" width="3" height="2.6" rx="0.6" fill="#BAE6FD"/><rect x="14" y="12" width="3" height="2.6" rx="0.6" fill="#BAE6FD"/><rect x="10.2" y="16" width="3.6" height="5" rx="0.8" fill="#10B981"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 11.2L12 4.8L19.5 11.2V19.5C19.5 20.3 18.8 21 18 21H6C5.2 21 4.5 20.3 4.5 19.5V11.2Z" fill="#DBEAFE"/><path d="M2.5 11.8L12 3.5L21.5 11.8L19.8 13.6L12 6.8L4.2 13.6L2.5 11.8Z" fill="#F97316"/><rect x="10" y="14" width="4" height="7" rx="1" fill="#2563EB"/><rect x="6.5" y="12.5" width="2.5" height="2.5" rx="0.5" fill="#FBBF24"/><rect x="15" y="12.5" width="2.5" height="2.5" rx="0.5" fill="#FBBF24"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 7.5C3 6.4 3.9 5.5 5 5.5H19C20.1 5.5 21 6.4 21 7.5V10C19.9 10 19 10.9 19 12C19 13.1 19.9 14 21 14V16.5C21 17.6 20.1 18.5 19 18.5H5C3.9 18.5 3 17.6 3 16.5V14C4.1 14 5 13.1 5 12C5 10.9 4.1 10 3 10V7.5Z" fill="#10B981"/><path d="M15.5 5.5H19C20.1 5.5 21 6.4 21 7.5V10C19.9 10 19 10.9 19 12C19 13.1 19.9 14 21 14V16.5C21 17.6 20.1 18.5 19 18.5H15.5V5.5Z" fill="#059669"/><rect x="7" y="9" width="6.5" height="2" rx="1" fill="#FEF3C7"/><rect x="7" y="13" width="4.5" height="2" rx="1" fill="#A7F3D0"/><path d="M15.5 7.5V16.5" stroke="#ECFDF5" stroke-width="1.4" stroke-dasharray="2 2"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="#10B981"/><path d="M8 12.2L10.8 15L16.5 9.2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  uncheckBox: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/></svg>`,
  checkMini: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#10B981"/><path d="M8 12.3L10.7 15L16.2 9.4" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  checkBlue: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#0284C7"/><path d="M8 12.3L10.7 15L16.2 9.4" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 14.5L12 21.5" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><path d="M7.5 4.5H16.5L15.3 9.5L17.8 12.5C18.2 13 17.8 13.8 17.1 13.8H6.9C6.2 13.8 5.8 13 6.2 12.5L8.7 9.5L7.5 4.5Z" fill="#F97316"/><rect x="6.5" y="3" width="11" height="2.4" rx="1.2" fill="#EA580C"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="20.4" rx="5.5" ry="1.8" fill="#BAE6FD"/><path d="M12 3C7.9 3 4.8 6.1 4.8 10.1C4.8 14.9 10.7 19.6 11.5 20.2C11.8 20.4 12.2 20.4 12.5 20.2C13.3 19.6 19.2 14.9 19.2 10.1C19.2 6.1 16.1 3 12 3Z" fill="#F97316"/><circle cx="12" cy="10" r="3" fill="#FFFFFF"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#2563EB"/><path d="M12 7.5V16.5M7.5 12H16.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  note: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="14" height="18" rx="2.5" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.3"/><rect x="7" y="7" width="8" height="1.8" rx="0.9" fill="#60A5FA"/><rect x="7" y="10.8" width="6.5" height="1.8" rx="0.9" fill="#60A5FA"/><rect x="7" y="14.6" width="5" height="1.8" rx="0.9" fill="#93C5FD"/><path d="M14.5 14.8L19.2 10.1L21.3 12.2L16.6 16.9L13.8 17.6L14.5 14.8Z" fill="#F97316"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none"><path d="M10.4 2.8H13.6L14.3 5.2C15 5.4 15.6 5.8 16.2 6.2L18.5 5.4L20.1 8.2L18.3 9.9C18.4 10.6 18.4 11.4 18.3 12.1L20.1 13.8L18.5 16.6L16.2 15.8C15.6 16.2 15 16.6 14.3 16.8L13.6 19.2H10.4L9.7 16.8C9 16.6 8.4 16.2 7.8 15.8L5.5 16.6L3.9 13.8L5.7 12.1C5.6 11.4 5.6 10.6 5.7 9.9L3.9 8.2L5.5 5.4L7.8 6.2C8.4 5.8 9 5.4 9.7 5.2L10.4 2.8Z" transform="translate(0 1)" fill="#3B82F6"/><circle cx="12" cy="12" r="3.4" fill="#EFF6FF"/><circle cx="12" cy="12" r="1.8" fill="#7C3AED"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none"><path d="M19.2 10.5C18.5 7.2 15.5 4.8 12 4.8C9.2 4.8 6.8 6.3 5.6 8.6" stroke="#2563EB" stroke-width="2.3" stroke-linecap="round"/><path d="M19.8 6.2L19.6 11L15 9.8" fill="#2563EB"/><path d="M4.8 13.5C5.5 16.8 8.5 19.2 12 19.2C14.8 19.2 17.2 17.7 18.4 15.4" stroke="#10B981" stroke-width="2.3" stroke-linecap="round"/><path d="M4.2 17.8L4.4 13L9 14.2" fill="#10B981"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.2C8.4 3.2 5.6 6 5.6 9.5C5.6 11.7 6.8 13.6 8.5 14.8C9 15.2 9.3 15.8 9.3 16.5H14.7C14.7 15.8 15 15.2 15.5 14.8C17.2 13.6 18.4 11.7 18.4 9.5C18.4 6 15.6 3.2 12 3.2Z" fill="#FBBF24"/><path d="M12 3.2C15.6 3.2 18.4 6 18.4 9.5C18.4 11.7 17.2 13.6 15.5 14.8C15 15.2 14.7 15.8 14.7 16.5H12V3.2Z" fill="#F59E0B"/><rect x="9" y="17.2" width="6" height="2" rx="1" fill="#475569"/><rect x="10" y="19.8" width="4" height="1.6" rx="0.8" fill="#64748B"/><circle cx="9.6" cy="8.4" r="1.4" fill="#FEF3C7"/></svg>`,
  warning: `<svg viewBox="0 0 24 24" fill="none"><path d="M10.7 3.8C11.3 2.7 12.7 2.7 13.3 3.8L21 17.8C21.6 18.9 20.8 20.2 19.6 20.2H4.4C3.2 20.2 2.4 18.9 3 17.8L10.7 3.8Z" fill="#F59E0B"/><path d="M12 8.2V13.4" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.35" fill="#FFFFFF"/></svg>`,
  shuffle: `<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 7.5H7.5C9.4 7.5 10.6 9.3 12 12C13.4 14.7 14.6 16.5 16.5 16.5H19.5" stroke="#7C3AED" stroke-width="2.4" stroke-linecap="round"/><path d="M17.2 13.8L20.5 16.5L17.2 19.2V13.8Z" fill="#7C3AED"/><path d="M3.5 16.5H7.5C9.4 16.5 10.6 14.7 12 12C13.4 9.3 14.6 7.5 16.5 7.5H19.5" stroke="#2563EB" stroke-width="2.4" stroke-linecap="round"/><path d="M17.2 4.8L20.5 7.5L17.2 10.2V4.8Z" fill="#2563EB"/></svg>`,
  trendDown: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" fill="#FEF3C7"/><path d="M6.2 8.5L10.2 12.2L13 9.8L17.5 14.6" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.2 15H18V11.2" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  badgeJr: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#10B981"/><rect x="6.5" y="8" width="11" height="8" rx="2" fill="#ECFDF5"/><rect x="8.2" y="10" width="7.6" height="2" rx="1" fill="#059669"/><rect x="8.2" y="13.2" width="4.6" height="1.5" rx="0.75" fill="#34D399"/></svg>`,
  badgeIcoca: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#7C3AED"/><rect x="6" y="8" width="12" height="8" rx="2" fill="#F5F3FF"/><rect x="6" y="10" width="12" height="2" fill="#A78BFA"/><rect x="8" y="13" width="3.5" height="1.8" rx="0.6" fill="#FBBF24"/></svg>`,
  bus: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3.5" width="16" height="15" rx="3" fill="#0284C7"/><rect x="6" y="6" width="12" height="6" rx="1.5" fill="#BAE6FD"/><rect x="6.5" y="14.2" width="3" height="2" rx="0.8" fill="#FDE68A"/><rect x="14.5" y="14.2" width="3" height="2" rx="0.8" fill="#FDE68A"/><rect x="9.5" y="4.5" width="5" height="1" rx="0.5" fill="#E0F2FE"/><rect x="6" y="18.2" width="3" height="2.6" rx="1" fill="#1E293B"/><rect x="15" y="18.2" width="3" height="2.6" rx="1" fill="#1E293B"/><rect x="4" y="12.5" width="16" height="1.3" fill="#F97316"/></svg>`,
  train: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="14.5" rx="3.2" fill="#059669"/><rect x="7" y="5.5" width="10" height="5.5" rx="1.4" fill="#BAE6FD"/><circle cx="8.5" cy="14.3" r="1.3" fill="#FDE68A"/><circle cx="15.5" cy="14.3" r="1.3" fill="#FDE68A"/><path d="M8 17.8L6 21M16 17.8L18 21M7.3 19.6H16.7" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/><rect x="5" y="11.5" width="14" height="1.4" fill="#34D399"/></svg>`,
  shinkansen: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 16.5H17.5C20.2 16.5 21.8 14.9 21.8 13.4C21.8 11.7 19.4 9.5 15.6 8.5L11.5 7.5H3V16.5Z" fill="#E2E8F0"/><path d="M3 13.2H20.8C20.4 14.1 19.3 14.8 17.5 14.8H3V13.2Z" fill="#2563EB"/><path d="M13 8.5L17.4 10C18.2 10.3 18.6 11 18.4 11.6H13V8.5Z" fill="#38BDF8"/><rect x="5" y="9.5" width="3" height="2.2" rx="0.6" fill="#38BDF8"/><rect x="9" y="9.5" width="3" height="2.2" rx="0.6" fill="#38BDF8"/><rect x="3" y="18.2" width="18" height="2" rx="1" fill="#F97316"/></svg>`,
  steamTrain: `<svg viewBox="0 0 24 24" fill="none"><circle cx="17.5" cy="5.2" r="2" fill="#CBD5E1"/><circle cx="14.5" cy="4.4" r="1.4" fill="#E2E8F0"/><rect x="15.5" y="7" width="3" height="4.5" rx="0.8" fill="#F59E0B"/><rect x="4" y="7.5" width="6.5" height="9" rx="1.4" fill="#EA580C"/><rect x="5.4" y="9.2" width="3.7" height="3.2" rx="0.6" fill="#FEF3C7"/><path d="M10.5 10.2H19C20.1 10.2 21 11.1 21 12.2V16.5H10.5V10.2Z" fill="#1E293B"/><rect x="10.5" y="13.2" width="10.5" height="1.5" fill="#F97316"/><circle cx="7.5" cy="18" r="2.3" fill="#10B981"/><circle cx="13.2" cy="18.2" r="2.1" fill="#10B981"/><circle cx="18.2" cy="18.2" r="2.1" fill="#10B981"/></svg>`,
  tram: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 3.5H15M12 3.5V6" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/><rect x="4.5" y="6" width="15" height="12.5" rx="2.8" fill="#10B981"/><rect x="6.5" y="8" width="11" height="5" rx="1.2" fill="#BAE6FD"/><rect x="4.5" y="13.6" width="15" height="2" fill="#FEF3C7"/><circle cx="8" cy="16.5" r="1" fill="#F97316"/><circle cx="16" cy="16.5" r="1" fill="#F97316"/><path d="M6.5 20.5H17.5" stroke="#64748B" stroke-width="2" stroke-linecap="round"/></svg>`,
  ferry: `<svg viewBox="0 0 24 24" fill="none"><rect x="7" y="5" width="10" height="5.5" rx="1.4" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1"/><rect x="10" y="3" width="4" height="2.4" rx="0.8" fill="#F97316"/><rect x="8.8" y="6.8" width="2.4" height="2" rx="0.4" fill="#38BDF8"/><rect x="12.8" y="6.8" width="2.4" height="2" rx="0.4" fill="#38BDF8"/><path d="M3.5 11H20.5L18.5 16.8H5.5L3.5 11Z" fill="#2563EB"/><path d="M4.3 13H19.7" stroke="#F97316" stroke-width="1.4"/><path d="M2.5 19C4.2 17.7 5.8 17.7 7.5 19C9.2 20.3 10.8 20.3 12.5 19C14.2 17.7 15.8 17.7 17.5 19C19.2 20.3 20.5 20.3 21.5 19" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>`,
  ship: `<svg viewBox="0 0 24 24" fill="none"><rect x="9.5" y="3" width="3.5" height="3.8" rx="0.8" fill="#F97316"/><rect x="6" y="6.5" width="12" height="4.8" rx="1.2" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/><path d="M3 11.5H21L18.6 17H5.4L3 11.5Z" fill="#1E40AF"/><circle cx="8.5" cy="14" r="1" fill="#FDE68A"/><circle cx="12" cy="14" r="1" fill="#FDE68A"/><circle cx="15.5" cy="14" r="1" fill="#FDE68A"/><path d="M2.5 19.3C4.3 18 6 18 7.8 19.3C9.6 20.6 11.2 20.6 13 19.3C14.8 18 16.5 18 18.2 19.3C19.6 20.3 20.6 20.3 21.5 19.5" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>`,
  canoe: `<svg viewBox="0 0 24 24" fill="none"><path d="M2.8 13.2C5.2 16.2 8.2 17.3 12 17.3C15.8 17.3 18.8 16.2 21.2 13.2C18.5 14.3 15.4 14.7 12 14.7C8.6 14.7 5.5 14.3 2.8 13.2Z" fill="#D97706"/><path d="M5.5 13.8C7.6 12.2 16.4 12.2 18.5 13.8H5.5Z" fill="#F59E0B"/><path d="M13.5 6L9.5 17.5" stroke="#92400E" stroke-width="1.9" stroke-linecap="round"/><ellipse cx="14.3" cy="5.8" rx="1.6" ry="2.6" transform="rotate(20 14.3 5.8)" fill="#F97316"/><path d="M3 19.5C5 18.4 7 18.4 9 19.5C11 20.6 13 20.6 15 19.5C17 18.4 19 18.4 21 19.5" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="#7C3AED"/><rect x="2.5" y="8.2" width="19" height="2.8" fill="#A78BFA"/><rect x="5.2" y="13" width="4.5" height="3.2" rx="0.8" fill="#FBBF24"/><rect x="12" y="13.8" width="6.5" height="1.8" rx="0.9" fill="#DDD6FE"/></svg>`,
  shoppingBag: `<svg viewBox="0 0 24 24" fill="none"><path d="M8.5 8.5V6.5C8.5 4.6 10.1 3 12 3C13.9 3 15.5 4.6 15.5 6.5V8.5" stroke="#7C3AED" stroke-width="2.1" stroke-linecap="round"/><path d="M4.5 8.5H19.5L20.5 19C20.6 20.1 19.7 21 18.6 21H5.4C4.3 21 3.4 20.1 3.5 19L4.5 8.5Z" fill="#F97316"/><path d="M12 8.5H19.5L20.5 19C20.6 20.1 19.7 21 18.6 21H12V8.5Z" fill="#FB7185"/><circle cx="9" cy="11.5" r="1.1" fill="#FFF7ED"/><circle cx="15" cy="11.5" r="1.1" fill="#FFF7ED"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 4.5H5.8L7.8 14.5H18.2L20.4 7.5H7" stroke="#2563EB" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.2 7.8H19.8L18 14H8L7.2 7.8Z" fill="#3B82F6"/><rect x="9.5" y="5.5" width="4" height="3.5" rx="0.8" fill="#F97316"/><rect x="14.2" y="6.2" width="3.2" height="2.8" rx="0.8" fill="#10B981"/><circle cx="9.2" cy="18.6" r="1.8" fill="#1E293B"/><circle cx="17" cy="18.6" r="1.8" fill="#1E293B"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="none"><path d="M8 5.2L9.5 3.8H14.5L16 5.2H19C20.1 5.2 21 6.1 21 7.2V17.5C21 18.6 20.1 19.5 19 19.5H5C3.9 19.5 3 18.6 3 17.5V7.2C3 6.1 3.9 5.2 5 5.2H8Z" fill="#2563EB"/><circle cx="12" cy="12.5" r="4.3" fill="#EFF6FF"/><circle cx="12" cy="12.5" r="2.7" fill="#38BDF8"/><circle cx="17.3" cy="8.2" r="1.1" fill="#FBBF24"/></svg>`,
  noodles: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 11.5H20C20 16.2 16.5 19.6 12 19.6C7.5 19.6 4 16.2 4 11.5Z" fill="#EA580C"/><rect x="8.5" y="19" width="7" height="2" rx="1" fill="#C2410C"/><path d="M6.5 11.5C6.5 9.2 9 8.2 12 8.2C15 8.2 17.5 9.2 17.5 11.5H6.5Z" fill="#FEF3C7"/><path d="M12.5 4.2L19.8 6.5M12 6.4L19.4 8.2" stroke="#92400E" stroke-width="1.6" stroke-linecap="round"/><circle cx="9.8" cy="10.2" r="1" fill="#10B981"/><circle cx="13.5" cy="10" r="1" fill="#10B981"/></svg>`,
  dolphin: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 15.8C5.2 10.2 9.4 6.2 14.8 6.4C17.4 6.5 19.2 7.8 20.2 9.4C18.5 9.8 17.5 10.8 17.2 12.1C15.2 10.9 11.8 11.3 9.7 13.7C8.9 14.6 8.3 15.7 7.8 16.8L5.3 17.8L4.5 15.8Z" fill="#0284C7"/><path d="M11.6 6.8L12.7 3.8L15 6.6L11.6 6.8Z" fill="#38BDF8"/><circle cx="16.5" cy="8.4" r="0.85" fill="#FFFFFF"/><path d="M2.8 19.4C4.6 18.2 6.4 18.2 8.2 19.4C10 20.6 11.8 20.6 13.6 19.4C15.4 18.2 17.2 18.2 19 19.4C20.2 20.2 21 20.2 21.5 19.8" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>`,
  sunset: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3.5" fill="#FEF3C7"/><path d="M7.2 13.8C7.2 11.1 9.3 9 12 9C14.7 9 16.8 11.1 16.8 13.8H7.2Z" fill="#F97316"/><path d="M12 5.8V7.4M6.4 8.2L7.5 9.3M17.6 8.2L16.5 9.3" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/><path d="M3 14H21V16.5C21 18.4 19.4 20 17.5 20H6.5C4.6 20 3 18.4 3 16.5V14Z" fill="#2563EB"/><path d="M6.5 16.8H17.5" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  baby: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12.8" r="7.2" fill="#FDBA74"/><path d="M5.4 11C6.2 7.2 8.8 5.2 12 5.2C15.2 5.2 17.8 7.2 18.6 11H5.4Z" fill="#2563EB"/><rect x="4.5" y="10" width="15" height="2" rx="1" fill="#F97316"/><circle cx="9.6" cy="13.6" r="1" fill="#1E293B"/><circle cx="14.4" cy="13.6" r="1" fill="#1E293B"/><path d="M10 16.4C10.8 17.3 13.2 17.3 14 16.4" stroke="#C2410C" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  torii: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 5.5C6.5 6.8 17.5 6.8 21 5.5L20.3 8.2H3.7L3 5.5Z" fill="#EF4444"/><rect x="4.8" y="10.2" width="14.4" height="2.2" rx="0.8" fill="#EA580C"/><rect x="6.5" y="8" width="2.4" height="11.5" rx="0.8" fill="#DC2626"/><rect x="15.1" y="8" width="2.4" height="11.5" rx="0.8" fill="#DC2626"/><rect x="10.8" y="8" width="2.4" height="3" fill="#B91C1C"/><path d="M3.2 19.6C5.5 18.5 7.5 18.5 9.8 19.6C12 20.6 14 20.6 16.2 19.6C18.2 18.6 19.6 18.7 21 19.5" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  deer: `<svg viewBox="0 0 24 24" fill="none"><path d="M8.5 8.5L6.5 4M6.5 4L4.8 5.2M6.5 4L8.2 3.2M15.5 8.5L17.5 4M17.5 4L19.2 5.2M17.5 4L15.8 3.2" stroke="#92400E" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="6.2" cy="10.5" rx="2.4" ry="1.4" transform="rotate(-20 6.2 10.5)" fill="#D97706"/><ellipse cx="17.8" cy="10.5" rx="2.4" ry="1.4" transform="rotate(20 17.8 10.5)" fill="#D97706"/><path d="M7.2 10.8C7.2 8.6 9.3 7.5 12 7.5C14.7 7.5 16.8 8.6 16.8 10.8L15.6 17.2C15.3 18.9 13.8 20.2 12 20.2C10.2 20.2 8.7 18.9 8.4 17.2L7.2 10.8Z" fill="#F59E0B"/><circle cx="9.8" cy="12.6" r="1" fill="#1E293B"/><circle cx="14.2" cy="12.6" r="1" fill="#1E293B"/><ellipse cx="12" cy="16.5" rx="1.7" ry="1.2" fill="#78350F"/></svg>`,
  slide: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 19.5V6.5C5 5.4 5.9 4.5 7 4.5H9.5" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/><path d="M5 10H8.5M5 14H8.5" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/><path d="M9 5.5C11.5 5.5 12.2 12.2 15.2 15.5C16.4 16.8 18 17.2 20 17.2" stroke="#F97316" stroke-width="3.2" stroke-linecap="round"/><rect x="3" y="19" width="18" height="2" rx="1" fill="#10B981"/></svg>`,
  okonomiyaki: `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="14.2" rx="9" ry="5.5" fill="#D97706"/><ellipse cx="12" cy="12.8" rx="8.5" ry="4.5" fill="#92400E"/><path d="M5.5 12.4C7 11 8.5 14 10 12.4C11.5 10.8 13 14 14.5 12.4C16 10.8 17.2 13.5 18.5 12.2" stroke="#FEF3C7" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.5" cy="11.2" r="1" fill="#10B981"/><circle cx="14.5" cy="11.5" r="1" fill="#10B981"/><circle cx="12" cy="13.8" r="1" fill="#10B981"/><path d="M9 6.8C9 5.5 10 5.5 10 4.3M14 6.8C14 5.5 15 5.5 15 4.3" stroke="#FB923C" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  castle: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 20.5L6 15.5H18L20 20.5H4Z" fill="#64748B"/><rect x="6.5" y="11" width="11" height="4.8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="0.9"/><path d="M4.2 11.4L7 8.8H17L19.8 11.4H4.2Z" fill="#1E293B"/><rect x="8.2" y="6.6" width="7.6" height="2.6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="0.8"/><path d="M6.2 7L12 3.2L17.8 7H6.2Z" fill="#1E293B"/><circle cx="12" cy="3.2" r="1" fill="#F59E0B"/><rect x="10.8" y="12.5" width="2.4" height="3" rx="0.5" fill="#F97316"/></svg>`,
  swords: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 4L16.5 15.5L14.8 17.2L3.8 6.2L5 4Z" fill="#38BDF8"/><path d="M19 4L7.5 15.5L9.2 17.2L20.2 6.2L19 4Z" fill="#94A3B8"/><path d="M13.5 14L17.5 18M6.5 18L10.5 14" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 16.5L19.5 19.5M7.5 16.5L4.5 19.5" stroke="#7C3AED" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  luggage: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 6V4.2C9 3.4 9.7 2.8 10.5 2.8H13.5C14.3 2.8 15 3.4 15 4.2V6" stroke="#475569" stroke-width="2" stroke-linecap="round"/><rect x="5.5" y="6" width="13" height="13.5" rx="2.6" fill="#2563EB"/><rect x="8.5" y="6" width="2" height="13.5" fill="#F97316"/><rect x="13.5" y="6" width="2" height="13.5" fill="#F97316"/><circle cx="8.2" cy="20.5" r="1.3" fill="#1E293B"/><circle cx="15.8" cy="20.5" r="1.3" fill="#1E293B"/></svg>`,
  cityscape: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="9" width="6.5" height="12" rx="1.2" fill="#38BDF8"/><rect x="9" y="4" width="6.5" height="17" rx="1.2" fill="#2563EB"/><rect x="15" y="10.5" width="6" height="10.5" rx="1.2" fill="#7C3AED"/><rect x="11" y="6.5" width="2.5" height="2" rx="0.4" fill="#FDE68A"/><rect x="11" y="10" width="2.5" height="2" rx="0.4" fill="#FDE68A"/><rect x="11" y="13.5" width="2.5" height="2" rx="0.4" fill="#FDE68A"/><rect x="5" y="11.5" width="2.2" height="2" rx="0.4" fill="#EFF6FF"/><rect x="17" y="13" width="2.2" height="2" rx="0.4" fill="#DDD6FE"/></svg>`,
  gamepad: `<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 7.5H17.5C19.8 7.5 21.5 9.5 21.2 12L20.4 16.8C20.1 18.4 18.4 19.2 17 18.4L14.8 16.8H9.2L7 18.4C5.6 19.2 3.9 18.4 3.6 16.8L2.8 12C2.5 9.5 4.2 7.5 6.5 7.5Z" fill="#7C3AED"/><path d="M7.5 10.5V14.5M5.5 12.5H9.5" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/><circle cx="15.4" cy="11.4" r="1.25" fill="#F97316"/><circle cx="17.8" cy="13.4" r="1.25" fill="#10B981"/></svg>`,
  matcha: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 10H19V14.5C19 17.8 16.2 20 12 20C7.8 20 5 17.8 5 14.5V10Z" fill="#FDE68A"/><ellipse cx="12" cy="10" rx="7" ry="2.4" fill="#10B981"/><path d="M9.5 6.5C9.5 5.2 10.5 5.2 10.5 4M13.5 6.5C13.5 5.2 14.5 5.2 14.5 4" stroke="#34D399" stroke-width="1.6" stroke-linecap="round"/><rect x="8.5" y="19.5" width="7" height="1.6" rx="0.8" fill="#D97706"/></svg>`,
  turtle: `<svg viewBox="0 0 24 24" fill="none"><circle cx="19" cy="12.6" r="2.4" fill="#34D399"/><circle cx="19.7" cy="12" r="0.6" fill="#1E293B"/><path d="M4.5 15C4.5 10.5 7.7 7.2 11.6 7.2C15.5 7.2 18.2 10.5 18.2 15H4.5Z" fill="#10B981"/><path d="M8 10.2H14.5L16 13.5H6.8L8 10.2Z" fill="#059669"/><rect x="6.5" y="15" width="2.8" height="3.2" rx="1.2" fill="#34D399"/><rect x="13.5" y="15" width="2.8" height="3.2" rx="1.2" fill="#34D399"/></svg>`,
  mushroom: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 13.2C4 7.8 7.5 4 12 4C16.5 4 20 7.8 20 13.2H4Z" fill="#EF4444"/><circle cx="8.6" cy="9.2" r="1.9" fill="#FFFFFF"/><circle cx="15.2" cy="8.8" r="1.7" fill="#FFFFFF"/><circle cx="12.2" cy="6.2" r="1.3" fill="#FFFFFF"/><path d="M8.5 13.2H15.5V18.2C15.5 19.5 14.4 20.5 13.1 20.5H10.9C9.6 20.5 8.5 19.5 8.5 18.2V13.2Z" fill="#FEF3C7"/><circle cx="10.7" cy="16.4" r="0.8" fill="#1E293B"/><circle cx="13.3" cy="16.4" r="0.8" fill="#1E293B"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L14.7 8.6L20.9 9.5L16.4 13.8L17.5 20L12 17.1L6.5 20L7.6 13.8L3.1 9.5L9.3 8.6L12 3Z" fill="#F59E0B"/><path d="M12 3L14.7 8.6L20.9 9.5L16.4 13.8L17.5 20L12 17.1V3Z" fill="#FBBF24"/></svg>`,
  wand: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 19.5L15 9" stroke="#7C3AED" stroke-width="2.8" stroke-linecap="round"/><path d="M16.2 3.2L17.3 6.2L20.4 7.3L17.3 8.4L16.2 11.4L15.1 8.4L12 7.3L15.1 6.2L16.2 3.2Z" fill="#FBBF24"/><circle cx="9.2" cy="6.4" r="1.3" fill="#38BDF8"/><circle cx="19" cy="13.2" r="1.2" fill="#F97316"/></svg>`,
  butterbeer: `<svg viewBox="0 0 24 24" fill="none"><rect x="5.5" y="8" width="10.5" height="12" rx="2.2" fill="#F59E0B"/><path d="M16 10.5H18C19.1 10.5 20 11.4 20 12.5V15.5C20 16.6 19.1 17.5 18 17.5H16" stroke="#D97706" stroke-width="2.1"/><path d="M5 8.5C5 6.8 6.4 5.5 8 5.5C8.8 4.4 10.5 4 12 4.6C13.6 4.2 15.8 5.2 16.2 7.2C16.8 7.5 17 8.2 16.6 8.8H5V8.5Z" fill="#FEF3C7"/><rect x="8" y="11" width="1.6" height="6.5" rx="0.8" fill="#FDE68A"/><rect x="11.8" y="11" width="1.6" height="6.5" rx="0.8" fill="#FDE68A"/></svg>`,
  animal: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 9.5L6 4.2L9.8 7.5M17 9.5L18 4.2L14.2 7.5" fill="#F59E0B"/><ellipse cx="12" cy="13.8" rx="6.6" ry="6" fill="#FDBA74"/><ellipse cx="12" cy="15.8" rx="3.4" ry="2.4" fill="#FEF3C7"/><circle cx="9.5" cy="12.5" r="1.1" fill="#1E293B"/><circle cx="14.5" cy="12.5" r="1.1" fill="#1E293B"/><circle cx="12" cy="15" r="1" fill="#92400E"/><path d="M16.5 17.8C17.5 15.8 19.6 15.4 21 16.4C20.2 18.2 18.2 19 16.5 17.8Z" fill="#10B981"/></svg>`,
  carrot: `<svg viewBox="0 0 24 24" fill="none"><path d="M16.5 3.5C15.5 5 15.6 6.8 16.8 7.6C18.2 6.8 19.2 5.4 19.4 3.8C18.4 3.4 17.4 3.3 16.5 3.5Z" fill="#10B981"/><path d="M20.5 6.8C19 6.6 17.4 7.2 16.8 8.3C18.2 9.2 19.8 9.2 21 8.4C21 7.8 20.8 7.2 20.5 6.8Z" fill="#059669"/><path d="M14.8 7.2C16.2 7.6 17.2 8.8 16.8 10.3L10.5 19.2C9.7 20.4 8.2 20.6 7.2 19.6L4.6 17C3.6 16 3.8 14.5 5 13.7L13.6 7.4C14 7.1 14.4 7.1 14.8 7.2Z" fill="#F97316"/><path d="M10.8 11L13 13.2M8 13.8L9.8 15.6" stroke="#FED7AA" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  nightCity: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="#1E3A8A"/><path d="M15.8 6.2C14.3 6.5 13.3 7.9 13.6 9.4C13.9 10.8 15.3 11.7 16.8 11.4C15.7 11.9 14.3 11.7 13.4 10.7C12.3 9.5 12.4 7.6 13.6 6.5C14.3 5.9 15.1 5.9 15.8 6.2Z" fill="#FBBF24"/><rect x="5" y="13" width="4.2" height="7.5" fill="#3B82F6"/><rect x="9.5" y="10.5" width="5" height="10" fill="#2563EB"/><rect x="14.8" y="13.8" width="4.2" height="6.7" fill="#7C3AED"/><rect x="11" y="12.5" width="2" height="1.5" fill="#FDE68A"/><rect x="11" y="15.2" width="2" height="1.5" fill="#F97316"/><rect x="6.2" y="15" width="1.8" height="1.5" fill="#FDE68A"/></svg>`,
  umbrella: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 13C4 8.2 7.6 4.8 12 4.8C16.4 4.8 20 8.2 20 13H4Z" fill="#7C3AED"/><path d="M12 4.8C14.5 4.8 16.4 8.2 16.4 13H7.6C7.6 8.2 9.5 4.8 12 4.8Z" fill="#3B82F6"/><path d="M12 13V18.2C12 19.4 11.1 20.3 9.9 20.3C8.9 20.3 8.1 19.6 8 18.6" stroke="#F97316" stroke-width="2.1" stroke-linecap="round"/><circle cx="6.2" cy="17" r="1.1" fill="#38BDF8"/><circle cx="17.8" cy="17.2" r="1.1" fill="#38BDF8"/><circle cx="15.5" cy="19.6" r="1" fill="#38BDF8"/></svg>`
};

function renderIcon(name, sizeClass = "fi-sm") {
  const svg = FLAT_ICONS[name] || FLAT_ICONS.pin;
  return `<span class="flat-icon ${sizeClass}" aria-hidden="true">${svg}</span>`;
}

// 舊版 localStorage 資料中若仍含 emoji，自動轉換成扁平圖示鍵名並清除殘留 emoji
const LEGACY_EMOJI_MAP = [
  ["\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}", "family"],
  ["\u2708\uFE0F", "plane"],
  ["\u2708", "plane"],
  ["\u{1F6EB}", "planeTakeoff"],
  ["\u{1F6EC}", "planeLanding"],
  ["\u{1F3E8}", "hotel"],
  ["\u{1F3E0}", "home"],
  ["\u{1F3AB}", "ticket"],
  ["\u{1F68C}", "bus"],
  ["\u{1F686}", "train"],
  ["\u{1F684}", "shinkansen"],
  ["\u{1F682}", "steamTrain"],
  ["\u{1F68B}", "tram"],
  ["\u26F4\uFE0F", "ferry"],
  ["\u26F4", "ferry"],
  ["\u{1F6A2}", "ship"],
  ["\u{1F6F6}", "canoe"],
  ["\u{1F4B3}", "card"],
  ["\u{1F6CD}\uFE0F", "shoppingBag"],
  ["\u{1F6CD}", "shoppingBag"],
  ["\u{1F6D2}", "cart"],
  ["\u{1F351}", "peach"],
  ["\u{1F4A1}", "bulb"],
  ["\u26A0\uFE0F", "warning"],
  ["\u26A0", "warning"],
  ["\u{1F4F8}", "camera"],
  ["\u{1F4F7}", "camera"],
  ["\u{1F35C}", "noodles"],
  ["\u{1F42C}", "dolphin"],
  ["\u{1F305}", "sunset"],
  ["\u{1F476}", "baby"],
  ["\u26E9\uFE0F", "torii"],
  ["\u26E9", "torii"],
  ["\u{1F98C}", "deer"],
  ["\u{1F6DD}", "slide"],
  ["\u{1F95E}", "okonomiyaki"],
  ["\u{1F3EF}", "castle"],
  ["\u2694\uFE0F", "swords"],
  ["\u2694", "swords"],
  ["\u{1F9F3}", "luggage"],
  ["\u{1F3D9}\uFE0F", "cityscape"],
  ["\u{1F3D9}", "cityscape"],
  ["\u{1F3AE}", "gamepad"],
  ["\u{1F500}", "shuffle"],
  ["\u{1F375}", "matcha"],
  ["\u{1F422}", "turtle"],
  ["\u{1F344}", "mushroom"],
  ["\u{1F31F}", "star"],
  ["\u{1FA84}", "wand"],
  ["\u{1F37A}", "butterbeer"],
  ["\u{1F999}", "animal"],
  ["\u{1F955}", "carrot"],
  ["\u{1F303}", "nightCity"],
  ["\u2614", "umbrella"],
  ["\u{1F4CC}", "pin"]
];

const EMOJI_STRIP_RE = /[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]+/gu;

function extractLegacyIcon(text, fallbackIcon) {
  const raw = String(text || "");
  let detected = fallbackIcon || "";
  for (const [token, iconName] of LEGACY_EMOJI_MAP) {
    if (raw.includes(token)) {
      detected = iconName;
      break;
    }
  }
  const clean = raw
    .replace(EMOJI_STRIP_RE, "")
    .replace(/^[ \t]+|[ \t]+$/g, "")
    .replace(/\n[ \t]+/g, "\n");
  return { icon: detected, text: clean };
}

const defaultTripData = {
  selectedDay: 1,
  activeTab: "itinerary", // itinerary | pass | flightHotel | checklist
  day6Option: "A", // A: 阿倍野 Q's Mall | B: 京都車站晚餐 (皆可全程用 JR 周遊券免費搭回大阪！)
  hotelNames: {
    okayama:
      "Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）｜2027/06/26–06/30 共 4 晚｜三人房禁菸｜訂房以 3 位大人計（小孩與父母同睡免費，實際入住 2 大 3 小）｜4 晚含稅 ¥80,775｜扣款日 2027/06/23｜已訂房（可免費取消＋延後付款）",
    osaka:
      "ESLEAD Hotel Osaka Ebisu｜2027/06/30–07/04 共 4 晚｜Deluxe Family Room｜實際入住 2 大 3 小｜訂房價 4 晚含稅 ¥50,616（最新追蹤基準價 ¥49,948）｜訂單號 1808436210｜已訂房（可免費取消＋延後付款，繼續追蹤跌價）"
  },
  days: [
    {
      day: 1,
      dayIcon: "planeLanding",
      date: "6/26 (六)",
      fullDate: "2027-06-26",
      city: "岡山",
      title: "航班抵達、出關接駁與市區採買",
      passIcon: "bus",
      passBadge: "機場利木津巴士（現場購票/刷卡）",
      passType: "bus",
      transportSummary: "IT214（11:30 桃園 T1 起飛 ➔ 15:05 抵達岡山 OKJ）。預計約 15:50～16:05 出關，16:10～16:40 搭利木津巴士（約 30 分鐘）直達 JR 岡山站，約 17:00 前後 Check-in。",
      hotelIcon: "hotel",
      hotelArea: "Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）｜第 1/4 晚",
      notes: "抵達 JR 岡山站約 16:40，約 17:00 前後至 Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）Check-in；建議一人帶孩子先辦入住，一人去岡山站綠色窗口兌換隔天要啟用的「JR 關西&廣島地區周遊券 (5日券)」及領取明日（週日限定！）麵包超人小火車指定席券！",
      items: [
        {
          id: "d1-0",
          time: "09:00 – 11:30",
          catIcon: "planeTakeoff",
          category: "桃園出發",
          title: "桃園機場第一航廈 (T1) 報到 ➔ 11:30 搭乘 IT214 起飛",
          desc: "建議 09:00 抵達桃園機場第一航廈台灣虎航櫃檯辦理託運（起飛前 2.5 小時）。11:30 準時起飛前往日本岡山（飛行時間約 2 小時 35 分）。",
          highlightIcon: "plane",
          highlight: "航班：台灣虎航 IT214｜2027/06/26 11:30 桃園 T1 ➔ 15:05 岡山 OKJ",
          mapQuery: "Taoyuan International Airport Terminal 1",
          done: false
        },
        {
          id: "d1-1",
          time: "15:05 – 16:05",
          catIcon: "planeLanding",
          category: "抵達與出關",
          title: "15:05 抵達岡山桃太郎機場 & 入境通關（約 15:50～16:05 出關）",
          desc: "岡山機場規模小巧、國際線同時間僅一班飛機，但因全機旅客同時排隊審查，2大3小加上領行李預計約 15:50～16:05 完成出關。",
          highlightIcon: "bulb",
          highlight: "出發前填妥 Visit Japan Web (VJW) 並截圖 QR Code，下機走快步可大幅縮短排隊時間！",
          mapQuery: "Okayama Momotaro Airport",
          done: false
        },
        {
          id: "d1-2",
          time: "16:10 – 16:40",
          catIcon: "bus",
          category: "機場交通與入住",
          title: "搭乘利木津巴士直達 JR 岡山站 ➔ 約 17:00 前後飯店 Check-in",
          desc: "出關大廳左轉出門就是「2號乘車處（往岡山站西口）」。巴士會配合 IT214 航班加開臨時加班車，16:10～16:40 搭車約 30 分鐘抵達岡山站，步行前往 Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前），約 17:00 前後辦理 Check-in。",
          highlightIcon: "ticket",
          highlight: "成人 ¥780 / 兒童 ¥390，可現場售票機買票或直接刷 ICOCA / 感應信用卡",
          mapQuery: "Daiwa Roynet Hotel Okayama-Ekimae",
          done: false
        },
        {
          id: "d1-3",
          time: "17:30 – 20:30",
          catIcon: "shoppingBag",
          category: "用餐與採買",
          title: "岡山車站前晚餐 / AEON MALL 岡山晚餐與採買",
          desc: "約 17:00 前後完成入住、換好 JR 周遊券與明日麵包超人車票後，17:30 後於岡山站前或經地下連通道步行 5 分鐘至 AEON MALL 岡山享用晚餐，順便在 1F 超市採買兒童零食、牛奶、岡山白桃與日用品。",
          highlightIcon: "peach",
          highlight: "AEON 1樓超市與 6-7樓餐廳街選擇非常豐富，推車友善！",
          mapQuery: "AEON MALL Okayama",
          done: false
        }
      ]
    },
    {
      day: 2,
      dayIcon: "steamTrain",
      date: "6/27 (日)",
      fullDate: "2027-06-27",
      city: "四國香川",
      title: "四國特色體驗：週日限定麵包超人小火車、踩烏龍麵與水族館",
      passIcon: "ticket",
      passBadge: "JR 關西&廣島周遊券 Day 1 / 5（今日起啟用！）",
      passType: "jr",
      transportSummary: "岡山 ➔ 琴平 ➔ 宇多津 ➔ 岡山。今日為週日，完美搭上假日行駛的「麵包超人小火車」！持周遊券需另備妥小火車綠色車廂指定席券與四國段補票。",
      hotelIcon: "hotel",
      hotelArea: "Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）｜第 2/4 晚",
      notes: "瀨戶大橋麵包超人小火車僅週末假日行駛，排在 6/27 (週日) 剛剛好！\n行程提醒：麵包超人小火車 11:17 絕對不能遲到；中野烏龍麵學校務必先確認預約場次時間，否則下午四國水族館會被擠掉；周遊券只包岡山到兒島，兒島之後到琴平／宇多津要另外補票，小火車是全車綠色車廂指定席，要先買好指定席券。",
      items: [
        {
          id: "d2-1",
          time: "10:00",
          catIcon: "camera",
          category: "鐵道攝影",
          title: "JR 岡山站月台鐵道攝影（啟用 JR 周遊券 Day 1）",
          desc: "提早進站到月台欣賞各式四國特急列車（南風號麵包超人列車、潮風號、Marine Liner 雙層列車）與彩繪列車進站。",
          highlightIcon: "camera",
          highlight: "鐵道迷小孩最愛時光！順便在車站買鐵路便當上車吃",
          mapQuery: "JR Okayama Station",
          done: false
        },
        {
          id: "d2-2",
          time: "11:17 – 12:43",
          catIcon: "steamTrain",
          category: "假日限定觀光列車",
          title: "搭乘「瀨戶大橋麵包超人小火車 1號」(岡山 ➔ 琴平)",
          desc: "週六日限定行駛！全車開放式木質吹風景觀車廂，行經壯觀的瀨戶大橋跨海前往四國琴平！車上有麵包超人紀念章、拍照區與地板透明觀景窗。",
          highlightIcon: "warning",
          highlight: "全車綠色車廂指定席，務必備妥「周遊券＋兒島至琴平段乘車券＋綠色車廂指定席券」",
          mapQuery: "Kotohira Station",
          done: false
        },
        {
          id: "d2-3",
          time: "下午",
          catIcon: "noodles",
          category: "親子手作",
          title: "中野烏龍麵學校（琴平校）踩麵團體驗",
          desc: "跟著熱情的老師邊放動感音樂邊用腳踩烏龍麵團、桿麵、切麵，最後現場煮熟自己做的烏龍麵當午餐，結業還可領取秘傳卷軸畢業證書與擀麵棍！",
          highlightIcon: "family",
          highlight: "報名配置：3 小體驗 ＋ 2 大陪同拍照協助",
          mapQuery: "Nakano Udon School Kotohira",
          done: false
        },
        {
          id: "d2-4",
          time: "下午～傍晚",
          catIcon: "dolphin",
          category: "海景水族館",
          title: "四國水族館（宇多津）看海豚與瀨戶內海夕陽",
          desc: "自琴平搭車前往宇多津站，步行前往緊鄰瀨戶內海的「四國水族館」。必看以瀨戶內海與夕陽為背景的無邊際海豚跳躍秀！",
          highlightIcon: "sunset",
          highlight: "夕陽時段的海豚池背光剪影超美，館內動線平緩好走",
          mapQuery: "Shikoku Aquarium",
          done: false
        },
        {
          id: "d2-5",
          time: "晚上",
          catIcon: "shinkansen",
          category: "特急返程",
          title: "宇多津 ➔ 岡山（搭乘快速 Marine Liner 或特急返回岡山站）",
          desc: "再次跨越瀨戶大橋返回岡山車站，於車站周邊享用晚餐回飯店休息。",
          highlightIcon: "",
          highlight: "",
          mapQuery: "Utazu Station",
          done: false
        }
      ]
    },
    {
      day: 3,
      dayIcon: "canoe",
      date: "6/28 (一)",
      fullDate: "2027-06-28",
      city: "倉敷",
      title: "倉敷一日遊：美觀地區遊船與 Outlet 採買",
      passIcon: "ticket",
      passBadge: "JR 關西&廣島周遊券 Day 2 / 5",
      passType: "jr",
      transportSummary: "持 JR 周遊券搭乘 JR 山陽本線（或伯備線）往返「岡山站 ⇄ 倉敷站」，車程僅約 17 分鐘。",
      hotelIcon: "hotel",
      hotelArea: "Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）｜第 3/4 晚",
      notes: "倉敷川遊船名額有限，抵達美觀地區後建議第一件事先去「倉敷館觀光案內所」購買當日船票！",
      items: [
        {
          id: "d3-1",
          time: "09:00",
          catIcon: "train",
          category: "鐵道移動",
          title: "JR 岡山站 ➔ JR 倉敷站（車程 17 分鐘）",
          desc: "持 JR 周遊券走自動改札機進站，搭乘 JR 山陽本線前往倉敷站，從南口步行約 10-15 分鐘進入美觀地區。",
          highlightIcon: "ticket",
          highlight: "使用 JR 周遊券 (第 2 天) 免費搭乘",
          mapQuery: "Kurashiki Station",
          done: false
        },
        {
          id: "d3-2",
          time: "上午",
          catIcon: "canoe",
          category: "散策與遊船",
          title: "倉敷美觀地區散策、川舟遊船與午餐",
          desc: "漫步白壁宅邸與柳樹沿岸，搭乘傳統小舟遊覽倉敷川。午餐可品嚐倉敷名物「ぶっかけ亭本舗 ふるいち」烏龍麵、Kappa 炸豬排或町家定食、白桃聖代。",
          highlightIcon: "canoe",
          highlight: "先衝倉敷館買船票，再慢慢逛牛仔褲街、史努比巧克力店與桃太郎機關博物館！",
          mapQuery: "Kurashiki Bikan Historical Quarter",
          done: false
        },
        {
          id: "d3-3",
          time: "下午",
          catIcon: "shoppingBag",
          category: "商場採買",
          title: "MITSUI OUTLET PARK 倉敷 & Ario 倉敷",
          desc: "從美觀地區走回倉敷站北口即可直通 Ario 商場與三井 Outlet！Ario 有美食街與童裝雜貨，中間還有「倉敷未來公園」綠意草皮廣場與小溪讓孩子放電。",
          highlightIcon: "baby",
          highlight: "Ario 2樓餐飲與親子設施齊全，逛累了隨時可休息",
          mapQuery: "MITSUI OUTLET PARK Kurashiki",
          done: false
        },
        {
          id: "d3-4",
          time: "傍晚",
          catIcon: "train",
          category: "返回岡山",
          title: "搭乘 JR 山陽本線返回岡山站",
          desc: "提著戰利品輕鬆搭 JR 回到岡山車站（免搬行李連住超輕鬆！）。",
          highlightIcon: "",
          highlight: "",
          mapQuery: "Okayama Station",
          done: false
        }
      ]
    },
    {
      day: 4,
      dayIcon: "torii",
      date: "6/29 (二)",
      fullDate: "2027-06-29",
      city: "廣島・宮島",
      title: "廣島一日遊：宮島海上大鳥居、野生鹿群與紙鶴塔溜滑梯",
      passIcon: "ticket",
      passBadge: "JR 關西&廣島周遊券 Day 3 / 5（新幹線＋渡輪全包！）",
      passType: "jr",
      transportSummary: "自岡山搭 JR 山陽新幹線至「廣島站」（約 38 分鐘），轉 JR 山陽本線至「宮島口站」搭乘「JR 西日本宮島渡輪」登島；下午返回市區前往「廣島紙鶴塔」。",
      hotelIcon: "hotel",
      hotelArea: "Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前）｜第 4/4 晚",
      notes: "持「JR 關西&廣島地區周遊券」不僅可無限搭岡山⇄廣島新幹線，連「JR 宮島渡輪」與廣島市內「JR 觀光循環巴士 Meipuru-pu」都免費包辦！（登宮島僅需每人另付 ¥100 宮島訪問稅）。\n行程提醒：嚴島神社大鳥居要看漲潮，出發前再查一次潮汐表；紙鶴塔 10:00–18:00、最後入場約 17:30，14:40 進去沒問題，不要拖到傍晚；這天目前只有在展望台看原爆圓頂，沒有排和平紀念資料館室內，如果想進去看，要從紙鶴塔那段挪時間。",
      items: [
        {
          id: "d4-1",
          time: "08:15 – 09:30",
          catIcon: "shinkansen",
          category: "新幹線＆渡輪",
          title: "JR 岡山站 ➔ 廣島站（新幹線 38分）➔ 宮島口站 ➔ JR 宮島渡輪",
          desc: "持周遊券搭乘山陽新幹線（Sakura/Nozomi 皆可）38 分鐘飆抵廣島站，轉乘 JR 山陽本線（約 28 分鐘）至「宮島口站」，出站走地下道至碼頭搭乘「JR 西日本宮島渡輪」（航程 10 分鐘，船隻會特地繞近大鳥居讓大家拍照！）。",
          highlightIcon: "ferry",
          highlight: "務必選擇右邊的「JR 西日本宮島渡輪」，出示 JR 關西&廣島周遊券免船票（僅需投 ¥100 訪問稅）！",
          mapQuery: "JR West Miyajima Ferry Terminal",
          done: false
        },
        {
          id: "d4-2",
          time: "09:40 – 13:30",
          catIcon: "torii",
          category: "世界遺產與小鹿",
          title: "宮島・嚴島神社：觀賞海上大鳥居、野生鹿群 & 表參道美食午餐",
          desc: "登島後沿著海濱步道與溫馴的野生小鹿互動拍照，參觀世界文化遺產「嚴島神社」與震撼的朱紅色海上大鳥居！中午在熱鬧的表參道商店街品嚐現烤牡蠣、星鰻飯（あなごめし）、炸紅葉饅頭（紅葉堂）與宮島冰淇淋。",
          highlightIcon: "deer",
          highlight: "宮島不賣鹿仙貝，記得提醒小朋友把紙張、地圖與塑膠袋收好，避免小鹿誤食喔！",
          mapQuery: "Itsukushima Jinja",
          done: false
        },
        {
          id: "d4-3",
          time: "13:30 – 14:30",
          catIcon: "tram",
          category: "返回廣島市區",
          title: "搭船返回宮島口 ➔ 前往廣島市區「紙鶴塔 / 原爆圓頂館前」",
          desc: "搭渡輪回宮島口站，可搭 JR 回廣島站轉乘免費的「廣島觀光循環巴士 Meipuru-pu（楓葉巴士）」直達原爆圓頂館前，或直接從廣島路面電車「廣電宮島口站」搭路面電車直達「原爆ドーム前站」（下車即達紙鶴塔！）。",
          highlightIcon: "bus",
          highlight: "若回廣島站轉搭紅色的「Meipuru-pu 觀光巴士」，出示 JR 周遊券全家人免費搭乘！",
          mapQuery: "Hiroshima Orizuru Tower",
          done: false
        },
        {
          id: "d4-4",
          time: "14:40 – 17:30",
          catIcon: "slide",
          category: "展望台＆螺旋溜滑梯",
          title: "廣島紙鶴塔 (Hiroshima Orizuru Tower)：體驗 12 層樓高螺旋溜滑梯！",
          desc: "登上木質微風吹拂的頂樓展望台「廣島之丘」俯瞰和平紀念公園與原爆圓頂館，體驗互動數位折紙鶴並投入巨大的「紙鶴牆」；接著讓孩子與大人一起挑戰從 12 樓一路滑到 1 樓的超刺激「SPIRAL SLIDE 螺旋溜滑梯」（分為每層可停靠與直達滑梯）！",
          highlightIcon: "slide",
          highlight: "螺旋溜滑梯免費包含在紙鶴塔門票內（建議穿長褲與球鞋體驗最順暢）！",
          mapQuery: "Hiroshima Orizuru Tower",
          done: false
        },
        {
          id: "d4-5",
          time: "18:00 – 20:00",
          catIcon: "okonomiyaki",
          category: "廣島燒晚餐＆返程",
          title: "廣島車站 ekie 美食街吃「廣島燒」➔ 搭新幹線 38 分鐘回岡山",
          desc: "返回廣島車站，在車站共構商場 ekie 1F「廣島燒一條街（麗ちゃん、みっちゃん總本店等）」品嚐正宗鐵板廣島燒，吃飽買楓葉饅頭伴手禮，搭山陽新幹線 38 分鐘輕鬆回岡山飯店！",
          highlightIcon: "shinkansen",
          highlight: "新幹線班次極多，吃飽隨時有車回岡山，完全不趕時間！",
          mapQuery: "ekie Hiroshima",
          done: false
        }
      ]
    },
    {
      day: 5,
      dayIcon: "castle",
      date: "6/30 (三)",
      fullDate: "2027-06-30",
      city: "岡山 ➔ 大阪",
      title: "歷史巡禮（岡山城・後樂園）與新幹線跨城至大阪",
      passIcon: "ticket",
      passBadge: "JR 關西&廣島周遊券 Day 4 / 5（搭新幹線往大阪！）",
      passType: "jr",
      transportSummary: "上午搭市區公車或路面電車往返後樂園。中午回飯店領行李，自岡山搭 JR 山陽新幹線至「新大阪站」，轉乘 JR 至「新今宮站」。",
      hotelIcon: "hotel",
      hotelArea: "ESLEAD Hotel Osaka Ebisu（大阪惠美須・新今宮周邊）｜第 1/4 晚",
      notes: "今日換飯店日！早上退房後行李先寄放 Daiwa Roynet Hotel Okayama-Ekimae（大和 Roynet 岡山站前），中午回飯店領取行李直接搭新幹線前往大阪，入住 ESLEAD Hotel Osaka Ebisu（6/30–7/4 共 4 晚）。",
      items: [
        {
          id: "d5-1",
          time: "09:00",
          catIcon: "castle",
          category: "歷史巡禮",
          title: "岡山後樂園 & 岡山城（烏城）武士體驗",
          desc: "從岡山站搭乘市區公車直達日本三大名園「岡山後樂園」漫步大草坪，隨後走過月見橋前往全新翻修的「岡山城」，體驗免費試穿城主/公主服飾與武士刀拍照！",
          highlightIcon: "swords",
          highlight: "岡山城內有電梯無障礙設施，2樓可換裝拍照、1樓可吃烏城白桃聖代",
          mapQuery: "Okayama Castle",
          done: false
        },
        {
          id: "d5-2",
          time: "中午",
          catIcon: "shinkansen",
          category: "新幹線跨城",
          title: "JR 岡山站 ➔ 新大阪站 ➔ 新今宮站（ESLEAD Hotel Osaka Ebisu 入住）",
          desc: "回 Daiwa Roynet Hotel Okayama-Ekimae 領取大型行李，使用 JR 周遊券搭乘「山陽新幹線 (Nozomi/Mizuho/Sakura 皆可搭)」約 45 分鐘飆速抵達新大阪，再轉 JR 前往新今宮站，至 ESLEAD Hotel Osaka Ebisu 寄放行李或 Check-in。",
          highlightIcon: "luggage",
          highlight: "若攜帶特大行李（三邊總和 160~250cm），記得事先用周遊券劃位「特大行李放置處附帶席」",
          mapQuery: "ESLEAD Hotel Osaka Ebisu",
          done: false
        },
        {
          id: "d5-3",
          time: "傍晚～晚上",
          catIcon: "cityscape",
          category: "商圈逛街",
          title: "大阪梅田商圈逛街（LUCUA osaka / 大丸梅田 13F）",
          desc: "從新今宮搭 JR 大阪環狀線直達「大阪站（梅田）」。逛 LUCUA 購物中心、大丸梅田店（13樓有寶可夢中心、任天堂大阪旗艦店、トミカ小汽車與樂高專賣店！）。",
          highlightIcon: "gamepad",
          highlight: "大丸梅田 13F 是小孩天堂，一次逛齊任天堂與寶可夢！",
          mapQuery: "LUCUA osaka",
          done: false
        }
      ]
    },
    {
      day: 6,
      dayIcon: "train",
      date: "7/1 (四)",
      fullDate: "2027-07-01",
      city: "京都 ➔ 大阪",
      title: "京都鐵道博物館、鴨川散步 & 晚餐二擇一（周遊券省最多！）",
      passIcon: "ticket",
      passBadge: "JR 關西&廣島周遊券 Day 5 / 5（最後一日・搭京都最划算！）",
      passType: "jr",
      transportSummary: "發揮周遊券最大價值！自新今宮/天王寺搭 JR（可免費搭 HARUKA 特急或新快速！）至「京都站」，轉 JR 嵯峨野線 1 站至「梅小路京都西站」。回程亦持 JR 周遊券免費返回天王寺（阿倍野）或新今宮！",
      hotelIcon: "hotel",
      hotelArea: "ESLEAD Hotel Osaka Ebisu（大阪惠美須・新今宮周邊）｜第 2/4 晚",
      notes: "把京都排在 Day 6（週四平日＋周遊券最後一天），不但每人現省 ¥1,900～¥3,500 長途車資（還能從天王寺免費搭 HARUKA 關空特急直達京都站！），平日去京都鐵道博物館排模擬器也更容易抽中！",
      hasOptions: true,
      optionKey: "day6Option",
      optionIcon: "shuffle",
      optionTitle: "Day 6 傍晚晚餐＆採買方案切換（回程皆用 JR 周遊券免費搭）：",
      optionIcons: {
        A: "shoppingBag",
        B: "matcha"
      },
      optionLabels: {
        A: "選項 A：搭 JR 回阿倍野 Q's Mall 採買晚餐",
        B: "選項 B：在京都車站吃完晚餐再搭 JR 回大阪"
      },
      optionsData: {
        A: [
          {
            id: "d6-a1",
            time: "08:30",
            catIcon: "train",
            category: "JR 周遊券出發",
            title: "JR 新今宮 / 天王寺 ➔ 京都站 ➔ 梅小路京都西站（周遊券免費！）",
            desc: "持 JR 周遊券最後一天免費搭乘！可從新今宮搭至天王寺轉「HARUKA 特急」直達京都站，或從新今宮搭環狀線至大阪站轉「JR 京都線新快速」至京都站，再轉搭嵯峨野線 1 站（3分鐘）即達梅小路京都西站！",
            highlightIcon: "ticket",
            highlight: "用 JR 周遊券搭長途京都線（甚至可搭 HARUKA 特急），把票券價值榨到最高！",
            mapQuery: "Umekoji-Kyotonishi Station",
            done: false
          },
          {
            id: "d6-a2",
            time: "上午～中午",
            catIcon: "steamTrain",
            category: "鐵道聖地（平日人少！）",
            title: "京都鐵道博物館：扇形車庫、實體 SL 蒸汽火車、駕駛模擬器",
            desc: "週四平日入館避開週末人潮！參觀壯觀的木造「扇形車庫」與轉車台、實際搭乘冒著白煙與汽笛聲的「SL Steam 號」蒸汽火車、體驗新幹線/在來線駕駛模擬器，中午在 2F 景觀餐廳邊看窗外新幹線與 HARUKA 呼嘯而過邊吃火車便當！",
            highlightIcon: "steamTrain",
            highlight: "平日抽中機率大增！駕駛模擬器要先用官方 App 抽選，SL 蒸汽火車票也要先買，不要現場才碰運氣。",
            mapQuery: "Kyoto Railway Museum",
            done: false
          },
          {
            id: "d6-a3",
            time: "下午",
            catIcon: "turtle",
            category: "河岸散策",
            title: "京都鴨川散步 & 跳烏龜石（三條～四條河原町 / 鴨川三角洲）",
            desc: "從梅小路搭公車或計程車前往鴨川河畔！沿著清澈河岸散步、帶 3 小踩水跳烏龜石（飛び石）、看水鳥與河岸風光，順便喝杯京都咖啡或抹茶下午茶。",
            highlightIcon: "turtle",
            highlight: "建議帶條小毛巾讓孩子在鴨川跳烏龜踩水清涼一下",
            mapQuery: "Kamogawa River Kyoto",
            done: false
          },
          {
            id: "d6-a4",
            time: "傍晚～晚上",
            catIcon: "shoppingBag",
            category: "選項 A：大阪阿倍野商圈",
            title: "持 JR 周遊券免費返回「天王寺站」：阿倍野 Q's Mall 晚餐與採買",
            desc: "回京都站持 JR 周遊券免費搭 HARUKA 特急或新快速返回「天王寺站」直通「阿倍野 Q's Mall」！這裡有超好買的「阿卡將本鋪 (Akachan)」、大型超市 Ito Yokado、Uniqlo、Bic Camera 與 3F/4F 豐富親子餐廳美食街。吃飽搭 JR 1 站（或散步）就回新今宮飯店！",
            highlightIcon: "baby",
            highlight: "全程 JR 免費搭回天王寺！亦可順遊隔壁棟「阿倍野 Harukas 300 展望台」看夜景",
            mapQuery: "Abeno Q's Mall",
            done: false
          }
        ],
        B: [
          {
            id: "d6-b1",
            time: "08:30",
            catIcon: "train",
            category: "JR 周遊券出發",
            title: "JR 新今宮 / 天王寺 ➔ 京都站 ➔ 梅小路京都西站（周遊券免費！）",
            desc: "持 JR 周遊券最後一天免費搭乘！可從天王寺搭「HARUKA 特急」或從大阪站搭「JR 京都線新快速」至京都站，再轉搭嵯峨野線 1 站（3分鐘）即達梅小路京都西站！",
            highlightIcon: "ticket",
            highlight: "用 JR 周遊券搭長途京都線（甚至可搭 HARUKA 特急），把票券價值榨到最高！",
            mapQuery: "Umekoji-Kyotonishi Station",
            done: false
          },
          {
            id: "d6-b2",
            time: "上午～中午",
            catIcon: "steamTrain",
            category: "鐵道聖地（平日人少！）",
            title: "京都鐵道博物館：扇形車庫、實體 SL 蒸汽火車、駕駛模擬器",
            desc: "週四平日入館避開週末人潮！參觀壯觀的木造「扇形車庫」與轉車台、實際搭乘冒著白煙與汽笛聲的「SL Steam 號」蒸汽火車、體驗新幹線/在來線駕駛模擬器，中午在 2F 景觀餐廳邊看窗外新幹線與 HARUKA 呼嘯而過邊吃火車便當！",
            highlightIcon: "steamTrain",
            highlight: "平日抽中機率大增！駕駛模擬器要先用官方 App 抽選，SL 蒸汽火車票也要先買，不要現場才碰運氣。",
            mapQuery: "Kyoto Railway Museum",
            done: false
          },
          {
            id: "d6-b3",
            time: "下午",
            catIcon: "turtle",
            category: "河岸散策",
            title: "京都鴨川散步 & 跳烏龜石（三條～四條河原町 / 鴨川三角洲）",
            desc: "從梅小路搭公車或計程車前往鴨川河畔！在鴨川三角洲或三條～四條大橋散步、帶 3 小踩水跳烏龜石（飛び石），享受悠閒的京都午後。",
            highlightIcon: "turtle",
            highlight: "不用趕回大阪，下午可以慢慢在鴨川與河原町散策",
            mapQuery: "Kamogawa River Kyoto",
            done: false
          },
          {
            id: "d6-b4",
            time: "傍晚～晚上",
            catIcon: "matcha",
            category: "選項 B：京都美食與伴手禮",
            title: "京都晚餐（京都車站伊勢丹 / Porta / 四條河原町）➔ 持 JR 周遊券免費返新今宮",
            desc: "回到京都車站（拉麵小路、名代豬排、壽喜燒、中村藤吉抹茶）或四條河原町悠閒享用晚餐，一次買齊京都限定伴手禮（Malebranche 茶之菓、生八橋等），吃飽後持 JR 周遊券從京都站免費搭 HARUKA 或新快速返回新今宮飯店！",
            highlightIcon: "ticket",
            highlight: "回程從京都車站搭 JR 回大阪新今宮完全免費（記得在午夜前出站）！",
            mapQuery: "Kyoto Station",
            done: false
          }
        ]
      }
    },
    {
      day: 7,
      dayIcon: "mushroom",
      date: "7/2 (五)",
      fullDate: "2027-07-02",
      city: "大阪 USJ",
      title: "日本環球影城 (USJ) 狂歡一日遊（週五入園・車資超便宜！）",
      passIcon: "card",
      passBadge: "ICOCA 刷卡日（新今宮⇄USJ 單程僅 ¥190！）",
      passType: "icoca",
      transportSummary: "今日起使用 ICOCA 刷卡！自 JR 新今宮站搭「大阪環狀線」於「西九條站」轉乘「JR 夢咲線」至「環球城站」，單程車資僅 ¥190（兒童 ¥90），移出周遊券最划算！",
      hotelIcon: "hotel",
      hotelArea: "ESLEAD Hotel Osaka Ebisu（大阪惠美須・新今宮周邊）｜第 3/4 晚",
      notes: "把 USJ 排在 Day 7 (週五)，不僅避開週六日大爆滿人潮，而且新今宮往返環球城站來回車資只要 ¥380，完全不浪費貴桑桑的 JR 周遊券！\n行程提醒：任天堂世界要整理券／預約時段，門票跟快速通關一定要先買好，7 歲雙胞胎有些設施有身高限制，出發前對一下想玩的項目。",
      items: [
        {
          id: "d7-1",
          time: "07:30",
          catIcon: "train",
          category: "出發入園",
          title: "新今宮 ➔ 西九條 ➔ 環球城站（刷 ICOCA 單程僅 ¥190）",
          desc: "刷 ICOCA 直接進站，在西九條站同月台轉乘往櫻島方向的列車，約 20 分鐘即可抵達環球影城大門口！",
          highlightIcon: "card",
          highlight: "新今宮到環球城站來回才 ¥380，刷 ICOCA 便宜又快速！",
          mapQuery: "Universal Studios Japan",
          done: false
        },
        {
          id: "d7-2",
          time: "上午",
          catIcon: "mushroom",
          category: "主題園區 1",
          title: "主攻：超級任天堂世界 (Super Nintendo World)",
          desc: "戴上能量手環敲磚塊收集金幣、挑戰「瑪利歐賽車～庫巴的挑戰書～」、搭乘親子友善的「耀西冒險」俯瞰整個蘑菇王國，以及全新「咚奇剛國度」！",
          highlightIcon: "star",
          highlight: "任天堂世界要整理券／預約時段，門票跟快速通關一定要先買好，7 歲雙胞胎有些設施有身高限制，出發前對一下想玩的項目；奇諾比奧咖啡廳也記得掃碼預約用餐時段。",
          mapQuery: "Super Nintendo World Osaka",
          done: false
        },
        {
          id: "d7-3",
          time: "下午",
          catIcon: "wand",
          category: "主題園區 2",
          title: "主攻：哈利波特魔法世界 & 小小兵樂園 / 環球奇境",
          desc: "走進活米村喝冰涼奶油啤酒（無酒精兒童可喝）、看霍格華茲城堡與魔杖互動魔法；下午可帶小朋友去「環球奇境 (Universal Wonderland)」或小小兵園區玩溫和設施。",
          highlightIcon: "butterbeer",
          highlight: "奶油啤酒冰沙版在 7 月初超消暑！",
          mapQuery: "The Wizarding World of Harry Potter Osaka",
          done: false
        },
        {
          id: "d7-4",
          time: "晚上",
          catIcon: "train",
          category: "賦歸休息",
          title: "環球城市步行街晚餐 ➔ 刷 ICOCA 返回新今宮飯店",
          desc: "出園後在 Universal CityWalk 用餐或買消夜，搭 JR 回到新今宮站好好泡澡休息。",
          highlightIcon: "",
          highlight: "",
          mapQuery: "Universal CityWalk Osaka",
          done: false
        }
      ]
    },
    {
      day: 8,
      dayIcon: "animal",
      date: "7/3 (六)",
      fullDate: "2027-07-03",
      city: "神戶 ➔ 大阪",
      title: "神戶生態互動（神戶動物王國）與週末神戶港百萬夜景",
      passIcon: "card",
      passBadge: "ICOCA 刷卡日 ＋ Port Liner 動物王國套票",
      passType: "icoca",
      transportSummary: "自新今宮刷 ICOCA 搭 JR 至「三ノ宮站」（或從難波搭阪神電車直達三宮更便宜！），轉乘神戶新交通 Port Liner 至「計算科學中心站」。",
      hotelIcon: "hotel",
      hotelArea: "ESLEAD Hotel Osaka Ebisu（大阪惠美須・新今宮周邊）｜第 4/4 晚",
      notes: "週六人多，在三宮先買動物王國＋Port Liner 套票（於 Port Liner 三宮站售票窗口購買來回電車優惠套票，等於送電車車資）！週六晚上的神戶港點燈與熱鬧市集氣氛超棒！\n行李提醒：這晚就要把行李打包好，因為 Day 9 是 10:30 退房、11:30 出發去機場，早上沒時間慢慢收。",
      items: [
        {
          id: "d8-1",
          time: "09:00",
          catIcon: "train",
          category: "跨城交通",
          title: "新今宮 ➔ 大阪站 ➔ JR 三ノ宮站 ➔ 計算科學中心站",
          desc: "刷 ICOCA 搭乘 JR 新快速列車前往神戶三ノ宮站，再轉乘高架無人駕駛的 Port Liner（孩子最愛坐第一排車頭看風景！）前往神戶動物王國。",
          highlightIcon: "ticket",
          highlight: "務必在 Port Liner 三宮站購買「動物王國門票＋Port Liner 來回套票」，直接省下 ¥580 電車費！",
          mapQuery: "Sannomiya Station",
          done: false
        },
        {
          id: "d8-2",
          time: "上午～下午",
          catIcon: "animal",
          category: "親子生態",
          title: "神戶動物王國（室內無障礙・水豚零距離互動）",
          desc: "全區幾乎為室內溫室與平坦無障礙步道，大晴天或下雨都不怕！可以親手餵食水豚、袋鼠、象龜，近距離看鯨頭鸛、兔猻，還有超震撼的飛鳥飛行秀與牧羊犬表演。",
          highlightIcon: "carrot",
          highlight: "水豚互動區超熱門，記得準備零錢買飼料讓 3 小餵個過癮！",
          mapQuery: "Kobe Animal Kingdom",
          done: false
        },
        {
          id: "d8-3",
          time: "傍晚～晚上",
          catIcon: "nightCity",
          category: "週末港灣夜景＆採買",
          title: "神戶港 (Kobe Harborland / umie / MOSAIC) 晚餐與百萬夜景",
          desc: "傍晚前往神戶港邊，在 umie 大型商場（有超好逛的百貨、玩具與美食）或馬賽克廣場 (MOSAIC) 享用晚餐、逛神戶麵包超人博物館 1F 免費商店區，欣賞週六夜晚浪漫的神戶塔、海洋博物館與摩天輪點燈夜景！",
          highlightIcon: "ship",
          highlight: "umie 商場與馬賽克廣場非常好逛好買，也能在這裡把最後伴手禮（神戶布丁、風月堂法蘭酥）買齊！",
          mapQuery: "Kobe Harborland umie",
          done: false
        },
        {
          id: "d8-4",
          time: "晚上",
          catIcon: "train",
          category: "返回大阪",
          title: "自 JR 神戶站（或三ノ宮站）刷 ICOCA 搭 JR 返回新今宮",
          desc: "從馬賽克廣場走地下街直通「JR 神戶站」只要約 8 分鐘（比回三宮更近！），搭 JR 新快速＋環狀線返回大阪新今宮打包行李。",
          highlightIcon: "cart",
          highlight: "若回新今宮後還想補貨，新今宮站旁就有 MEGA 唐吉訶德新世界店（開到凌晨）！",
          mapQuery: "JR Kobe Station",
          done: false
        }
      ]
    },
    {
      day: 9,
      dayIcon: "planeTakeoff",
      date: "7/4 (日)",
      fullDate: "2027-07-04",
      city: "關西機場 ➔ 返台",
      title: "整理行李、直達關西機場搭 JX823 返台",
      passIcon: "train",
      passBadge: "機場直達車（南海電鐵 / JR Haruka）",
      passType: "bus",
      transportSummary: "JX823（15:10 關西 T1 起飛 ➔ 17:05 抵達桃園 T1）。10:30 退房，約 11:30–12:00 從大阪出發，13:10 前抵達關西機場。",
      hotelIcon: "home",
      hotelArea: "溫暖的家",
      notes: "星宇航空 JX823 為下午 15:10 關西 T1 起飛、17:05 抵達桃園 T1！早上從容吃完早餐，10:30 自 ESLEAD Hotel Osaka Ebisu 退房，約 11:30–12:00 從大阪出發，13:10 前抵達關西機場時間非常充裕！",
      items: [
        {
          id: "d9-1",
          time: "10:30 – 13:00",
          catIcon: "luggage",
          category: "退房與機場電車",
          title: "ESLEAD Hotel Osaka Ebisu 10:30 退房 ➔ 11:30–12:00 從大阪出發往關西機場",
          desc: "10:30 辦理退房後可先輕鬆吃早午餐或整理行李；約 11:30–12:00 從大阪（新今宮站）搭乘「南海電鐵（Rapi:t 特急 36 分鐘 / 空港急行 42 分鐘）」或「JR 關空快速 / Haruka」一班車直達關西國際機場，於 13:10 前抵達關西機場 T1。",
          highlightIcon: "train",
          highlight: "11:30–12:00 左右從大阪出發，13:10 前抵達關西機場最從容！",
          mapQuery: "Kansai International Airport",
          done: false
        },
        {
          id: "d9-2",
          time: "13:10 – 14:40",
          catIcon: "plane",
          category: "報到、出境與免稅店",
          title: "關西國際機場第一航廈 (T1) 報到託運 & 免稅店最後採買",
          desc: "13:10 前抵達關西機場第一航廈星宇航空櫃檯辦理行李託運。關西機場隨身行李安檢與出境審查建議預留 40～50 分鐘，通關後可在全新改裝的 KIX 免稅店採買最後伴手禮或享用輕食，14:40 前往登機門。",
          highlightIcon: "shoppingBag",
          highlight: "13:10 前抵達機場完成報到，預留充裕時間通關與逛免稅店！",
          mapQuery: "Kansai International Airport Terminal 1",
          done: false
        },
        {
          id: "d9-3",
          time: "15:10 – 17:05",
          catIcon: "planeTakeoff",
          category: "平安返台",
          title: "15:10 搭乘星宇航空 JX823 起飛 ➔ 17:05 抵達桃園機場 T1",
          desc: "14:40 前往登機門準備登機，15:10 準時自關西機場第一航廈 (T1) 起飛（飛行時間約 2 小時 55 分）。預計台灣時間 17:05 抵達桃園國際機場第一航廈 (T1)，領行李出關約 17:45～18:00。",
          highlightIcon: "plane",
          highlight: "航班：星宇航空 JX823｜2027/07/04 15:10 關西 T1 ➔ 17:05 桃園 T1",
          mapQuery: "Taoyuan International Airport",
          done: false
        }
      ]
    }
  ],
  checklist: [
    { id: "c1", text: "護照效期確認（2大3小，需滿 6 個月以上）", done: false },
    { id: "c2", text: "台灣虎航 IT214（6/26 11:30–15:05）& 星宇航空 JX823（7/4 15:10–17:05）電子機票確認", done: false },
    { id: "c3", text: "購買「JR 關西&廣島地區周遊券 5日券」(6/27~7/1 連續使用，含廣島新幹線與宮島渡輪)", done: false },
    { id: "c4", text: "預訂 6/27 (週日)「瀨戶大橋麵包超人小火車 1號 (11:17)」綠色車廂指定席券", done: false },
    { id: "c5", text: "預約 6/27「中野烏龍麵學校（琴平校）」(3小體驗＋2大陪同)", done: false },
    { id: "c6", text: "購買 7/2 (週五)「日本環球影城 USJ」門票 & 下載官方 App 綁定", done: false },
    { id: "c7", text: "準備全員 ICOCA 卡（含兒童 ICOCA，Day 7~9 使用）", done: false },
    { id: "c8", text: "出發前填寫 Visit Japan Web (VJW) 入境與海關申報 QR Code", done: false },
    { id: "c9", text: "日本網卡 / eSIM / 漫遊開通 & 行動電源隨身攜帶", done: false },
    { id: "c10", icon: "umbrella", text: "天氣與雨備提醒：6 月底梅雨尾又熱又濕，下午容易下雨，準備雨具跟水，Day 2、Day 4、Day 8 有戶外段，動物王國跟水族館是室內多，可當雨天備案", done: false }
  ]
};

function sanitizeItem(item) {
  const cat = extractLegacyIcon(item.category, item.catIcon || "pin");
  const hl = extractLegacyIcon(item.highlight, item.highlightIcon || "");
  return {
    ...item,
    catIcon: item.catIcon || cat.icon || "pin",
    category: cat.text,
    highlightIcon: item.highlightIcon || (hl.text ? hl.icon || "bulb" : ""),
    highlight: hl.text
  };
}

function migrateSavedState(parsed) {
  const merged = { ...JSON.parse(JSON.stringify(defaultTripData)), ...parsed };

  if (Array.isArray(merged.days)) {
    merged.days = merged.days.map((d) => {
      const defDay = defaultTripData.days.find((x) => x.day === d.day) || {};
      const passInfo = extractLegacyIcon(d.passBadge, d.passIcon || defDay.passIcon || "train");
      const hotelInfo = extractLegacyIcon(d.hotelArea, d.hotelIcon || defDay.hotelIcon || "hotel");
      const optTitleInfo = d.optionTitle
        ? extractLegacyIcon(d.optionTitle, d.optionIcon || defDay.optionIcon || "shuffle")
        : { icon: defDay.optionIcon || "shuffle", text: "" };
      const cleanNotes = extractLegacyIcon(d.notes || "", "").text;

      const updatedDay = {
        ...defDay,
        ...d,
        dayIcon: d.dayIcon || defDay.dayIcon || "train",
        passIcon: d.passIcon || passInfo.icon || "train",
        passBadge: passInfo.text,
        hotelIcon: d.hotelIcon || hotelInfo.icon || "hotel",
        hotelArea: hotelInfo.text,
        notes: cleanNotes
      };

      if (d.hasOptions) {
        updatedDay.optionIcon = d.optionIcon || optTitleInfo.icon || "shuffle";
        updatedDay.optionTitle = optTitleInfo.text || defDay.optionTitle;
        const labelA = extractLegacyIcon(
          d.optionLabels && d.optionLabels.A,
          (d.optionIcons && d.optionIcons.A) || (defDay.optionIcons && defDay.optionIcons.A) || "shoppingBag"
        );
        const labelB = extractLegacyIcon(
          d.optionLabels && d.optionLabels.B,
          (d.optionIcons && d.optionIcons.B) || (defDay.optionIcons && defDay.optionIcons.B) || "matcha"
        );
        updatedDay.optionIcons = { A: labelA.icon, B: labelB.icon };
        updatedDay.optionLabels = { A: labelA.text, B: labelB.text };
        if (d.optionsData) {
          updatedDay.optionsData = {
            A: (d.optionsData.A || []).map(sanitizeItem),
            B: (d.optionsData.B || []).map(sanitizeItem)
          };
        }
      } else if (Array.isArray(d.items)) {
        updatedDay.items = d.items.map(sanitizeItem);
      }

      return updatedDay;
    });
  }

  if (Array.isArray(merged.checklist)) {
    merged.checklist = merged.checklist.map((c) => {
      const defItem = defaultTripData.checklist.find((x) => x.id === c.id);
      const parsedText = extractLegacyIcon(c.text, c.icon || (defItem && defItem.icon) || "");
      return {
        ...c,
        icon: c.icon || parsedText.icon || "",
        text: parsedText.text
      };
    });
  }

  return merged;
}

let state = loadState();

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return migrateSavedState(parsed);
    }
  } catch (e) {
    console.warn("讀取儲存資料失敗，使用預設行程", e);
  }
  return JSON.parse(JSON.stringify(defaultTripData));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("儲存失敗", e);
  }
}

function updateCountdown() {
  const badge = document.getElementById("countdownBadge");
  const statDays = document.getElementById("statCountdownDays");
  const statSub = document.getElementById("statCountdownSub");
  const target = new Date("2027-06-26T11:30:00+08:00");
  const now = new Date();
  const diffMs = target - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs > 0) {
    if (badge) {
      badge.innerHTML = `${renderIcon("hourglass", "fi-sm")}<span>距離出發還有 ${diffDays} 天</span>`;
    }
    if (statDays) {
      statDays.textContent = `${diffDays} 天`;
    }
    if (statSub) {
      statSub.textContent = "2027/06/26 11:30 起飛";
    }
  } else if (diffDays >= -8) {
    const tripDay = Math.min(9, Math.max(1, Math.floor((now - target) / (1000 * 60 * 60 * 24)) + 1));
    if (badge) {
      badge.innerHTML = `${renderIcon("party", "fi-sm")}<span>旅途進行中！Day ${tripDay}</span>`;
    }
    if (statDays) {
      statDays.textContent = `Day ${tripDay}`;
    }
    if (statSub) {
      statSub.textContent = "9 天 8 夜進行中";
    }
  } else {
    if (badge) {
      badge.innerHTML = `${renderIcon("sparkle", "fi-sm")}<span>美好旅程回憶</span>`;
    }
    if (statDays) {
      statDays.textContent = "已完成";
    }
    if (statSub) {
      statSub.textContent = "2027/06/26 – 07/04";
    }
  }
}

function renderDayPills() {
  const container = document.getElementById("daySelector");
  if (!container) return;
  container.innerHTML = state.days
    .map((d) => {
      const isActive = d.day === state.selectedDay ? "active" : "";
      const isJr = d.passType === "jr" ? "jr-pass-day" : "";
      const shortDate = d.date.split(" ")[0];
      return `
        <button class="day-pill ${isActive} ${isJr}" onclick="selectDay(${d.day})">
          <span class="d-top">
            ${renderIcon(d.dayIcon || "train", "fi-xs")}
            <span class="d-num">Day ${d.day}</span>
          </span>
          <span class="d-date">${shortDate}</span>
          <span class="d-city">${d.city.split(" ")[0]}</span>
        </button>
      `;
    })
    .join("");
}

function selectDay(dayNum) {
  state.selectedDay = dayNum;
  state.activeTab = "itinerary";
  saveState();
  renderAll();
}

function switchTab(tabName) {
  state.activeTab = tabName;
  saveState();
  renderAll();
}

function switchDayOption(optionKey, opt) {
  state[optionKey] = opt;
  saveState();
  renderMainContent();
}

function toggleItemDone(dayNum, itemId) {
  const dayObj = state.days.find((d) => d.day === dayNum);
  if (!dayObj) return;

  if (dayObj.hasOptions) {
    const key = dayObj.optionKey || "day8Option";
    const currentOpt = state[key] || "A";
    const list = dayObj.optionsData[currentOpt] || [];
    const item = list.find((i) => i.id === itemId);
    if (item) item.done = !item.done;
  } else {
    const item = dayObj.items.find((i) => i.id === itemId);
    if (item) item.done = !item.done;
  }
  saveState();
  renderMainContent();
}

function updateDayNote(dayNum, val) {
  const dayObj = state.days.find((d) => d.day === dayNum);
  if (!dayObj) return;
  dayObj.notes = val;
  saveState();
}

function toggleChecklist(id) {
  const item = state.checklist.find((c) => c.id === id);
  if (item) {
    item.done = !item.done;
    saveState();
    renderMainContent();
  }
}

function addChecklistItem() {
  const input = document.getElementById("newChecklistInput");
  if (!input || !input.value.trim()) return;
  const cleaned = extractLegacyIcon(input.value.trim(), "");
  state.checklist.push({
    id: "c-" + Date.now(),
    icon: cleaned.icon || "",
    text: cleaned.text || input.value.trim(),
    done: false
  });
  input.value = "";
  saveState();
  renderMainContent();
}

function updateHotelInfo(key, val) {
  state.hotelNames[key] = val;
  saveState();
}

function openAddEventModal() {
  document.getElementById("addEventModal").classList.add("open");
}

function closeAddEventModal() {
  document.getElementById("addEventModal").classList.remove("open");
}

function saveNewEvent() {
  const time = document.getElementById("evtTime").value.trim() || "自訂時段";
  const title = document.getElementById("evtTitle").value.trim();
  const desc = document.getElementById("evtDesc").value.trim();
  const mapQuery = document.getElementById("evtMap").value.trim() || title;

  if (!title) {
    alert("請輸入行程標題！");
    return;
  }

  const dayObj = state.days.find((d) => d.day === state.selectedDay);
  const newItem = {
    id: "custom-" + Date.now(),
    time,
    catIcon: "pin",
    category: "自訂行程",
    title,
    desc: desc || "自訂補充行程項目",
    highlightIcon: "",
    highlight: "",
    mapQuery,
    done: false
  };

  if (dayObj.hasOptions) {
    const key = dayObj.optionKey || "day8Option";
    const currentOpt = state[key] || "A";
    dayObj.optionsData[currentOpt].push(newItem);
  } else {
    dayObj.items.push(newItem);
  }

  document.getElementById("evtTime").value = "";
  document.getElementById("evtTitle").value = "";
  document.getElementById("evtDesc").value = "";
  document.getElementById("evtMap").value = "";

  closeAddEventModal();
  saveState();
  renderMainContent();
}

function resetDefaultData() {
  if (confirm("確定要重置所有自訂修改與勾選狀態，恢復預設行程嗎？")) {
    localStorage.removeItem(STORAGE_KEY);
    state = JSON.parse(JSON.stringify(defaultTripData));
    renderAll();
  }
}

function renderItineraryView() {
  const d = state.days.find((x) => x.day === state.selectedDay);
  if (!d) return "";

  const transportClass =
    d.passType === "jr"
      ? "transport-jr"
      : d.passType === "icoca"
      ? "transport-icoca"
      : "transport-bus";

  const transportPillClass =
    d.passType === "jr"
      ? "pill-green"
      : d.passType === "icoca"
      ? "pill-amber"
      : "pill-navy";

  const transportPillLabel =
    d.passType === "jr"
      ? "JR 周遊券"
      : d.passType === "icoca"
      ? "ICOCA 刷卡"
      : "機場交通";

  const optKey = d.optionKey || "day8Option";
  const currentOpt = state[optKey] || "A";
  const currentItems = d.hasOptions ? d.optionsData[currentOpt] : d.items;

  const optIcon = d.optionIcon || "shuffle";
  const optTitle =
    d.optionTitle || "二擇一彈性方案切換（點擊切換當日行程）：";
  const iconA = (d.optionIcons && d.optionIcons.A) || "shoppingBag";
  const iconB = (d.optionIcons && d.optionIcons.B) || "matcha";
  const labelA = (d.optionLabels && d.optionLabels.A) || "選項 A";
  const labelB = (d.optionLabels && d.optionLabels.B) || "選項 B";

  const optionSwitcherHtml = d.hasOptions
    ? `
      <div class="option-switcher">
        <div class="option-switcher-title">
          ${renderIcon(optIcon, "fi-sm")}
          <span>${optTitle}</span>
        </div>
        <div class="option-buttons">
          <button class="opt-btn ${currentOpt === "A" ? "active" : ""}" onclick="switchDayOption('${optKey}', 'A')">
            ${renderIcon(iconA, "fi-sm")}
            <span>${labelA}</span>
          </button>
          <button class="opt-btn ${currentOpt === "B" ? "active" : ""}" onclick="switchDayOption('${optKey}', 'B')">
            ${renderIcon(iconB, "fi-sm")}
            <span>${labelB}</span>
          </button>
        </div>
      </div>
    `
    : "";

  const itemsHtml = currentItems
    .map((item) => {
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        item.mapQuery || item.title
      )}`;
      return `
        <div class="timeline-item ${item.done ? "completed" : ""}">
          <div class="timeline-dot"></div>
          <div class="item-top-row">
            <span class="pill pill-navy">${item.time}</span>
            <span class="item-category">
              ${renderIcon(item.catIcon || "pin", "fi-sm")}
              <span>${item.category}</span>
            </span>
          </div>
          <h3 class="item-title">${item.title}</h3>
          <p class="item-desc">${item.desc}</p>
          ${
            item.highlight
              ? `<div class="item-highlight">
                  ${renderIcon(item.highlightIcon || "bulb", "fi-sm")}
                  <span>${item.highlight}</span>
                </div>`
              : ""
          }
          <div class="item-actions">
            <a class="action-btn map-btn" href="${mapUrl}" target="_blank" rel="noopener">
              ${renderIcon("mapPin", "fi-sm")}
              <span>Google 地圖導航</span>
            </a>
            <button class="action-btn check-btn" onclick="toggleItemDone(${d.day}, '${item.id}')">
              ${
                item.done
                  ? `${renderIcon("checkCircle", "fi-sm")}<span>已完成 (點擊取消)</span>`
                  : `${renderIcon("uncheckBox", "fi-sm")}<span>標記完成</span>`
              }
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <section class="dashboard-section">
      <div class="cards-stack">
        <div class="day-summary-card">
          <div class="day-header-row">
            <div class="day-title-group">
              <span class="day-date-chip">Day ${d.day} ・ 2027/${d.date}</span>
              <h2>${d.title}</h2>
            </div>
            <span class="pill pill-navy">
              ${renderIcon("mapPin", "fi-xs")}
              <span>${d.city}</span>
            </span>
          </div>

          <div class="info-grid">
            <div class="info-box ${transportClass}">
              <span class="info-box-icon">${renderIcon(d.passIcon || "train", "fi-lg")}</span>
              <div class="info-box-content">
                <div class="info-box-label">
                  <span class="pill ${transportPillClass}">${transportPillLabel}</span>
                  <span class="info-box-badge-text">${d.passBadge}</span>
                </div>
                <div class="info-box-text">${d.transportSummary}</div>
              </div>
            </div>
            <div class="info-box hotel-box">
              <span class="info-box-icon">${renderIcon(d.hotelIcon || "hotel", "fi-lg")}</span>
              <div class="info-box-content">
                <div class="info-box-label">
                  <span>當晚住宿</span>
                  ${d.day <= 8 ? '<span class="pill pill-green">已訂房</span>' : ""}
                </div>
                <div class="info-box-main">${d.hotelArea}</div>
              </div>
            </div>
          </div>
        </div>

        ${optionSwitcherHtml}
      </div>
    </section>

    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon(d.dayIcon || "train", "fi-md")}<span>Day ${d.day} 行程時間軸</span></h2>
        <span class="section-note">2027/${d.date} · ${d.city}</span>
      </div>
      <div class="timeline-list">
        ${itemsHtml}
      </div>
    </section>

    <section class="dashboard-section">
      <div class="cards-stack">
        <button class="add-event-btn" onclick="openAddEventModal()">
          ${renderIcon("plus", "fi-sm")}
          <span>在 Day ${d.day} 新增自訂行程或餐廳</span>
        </button>

        <div class="day-notes-card">
          <h4>
            <span class="icon-inline">
              ${renderIcon("note", "fi-sm")}
              <span>Day ${d.day} 隨手備註（自動儲存）</span>
            </span>
          </h4>
          <textarea
            class="notes-textarea"
            placeholder="輸入訂位代號、乘車班次、或是注意事項..."
            oninput="updateDayNote(${d.day}, this.value)"
          >${escapeHtml(d.notes || "")}</textarea>
        </div>
      </div>
    </section>
  `;
}

function renderPassView() {
  return `
    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("ticket", "fi-md")}<span>9 天 8 夜 交通票券總覽</span></h2>
        <span class="section-note">JR 5 日券＋ICOCA 最佳配比</span>
      </div>
      <div class="section-card">
        <p class="card-lead">
          配合新增廣島・宮島一日遊，本行程使用超划算的 <strong>「JR 關西&廣島地區周遊券 (5日券)」</strong>，於 <strong>Day 2 (6/27) ～ Day 6 (7/1)</strong> 連續使用，一張票包辦<strong>岡山⇄廣島新幹線、JR宮島渡輪、倉敷、岡山➔新大阪新幹線與京都長途線</strong>！
        </p>
        <div class="pass-tip-banner">
          ${renderIcon("bulb", "fi-sm")}
          <span>省錢神調度：把車資最貴的「京都一日遊 (來回 ¥1,900~¥3,500)」排在 Day 6 周遊券最後一日；車資最便宜的「USJ (來回僅 ¥380)」移到 Day 7 刷 ICOCA！</span>
        </div>
        <div class="pass-timeline-bar">
          <div class="pass-cell bus">D1<br>6/26<br>巴士</div>
          <div class="pass-cell jr">D2<br>6/27<br>JR 1</div>
          <div class="pass-cell jr">D3<br>6/28<br>JR 2</div>
          <div class="pass-cell jr">D4<br>6/29<br>JR 3</div>
          <div class="pass-cell jr">D5<br>6/30<br>JR 4</div>
          <div class="pass-cell jr">D6<br>7/1<br>JR 5</div>
          <div class="pass-cell icoca">D7<br>7/2<br>ICOCA</div>
          <div class="pass-cell icoca">D8<br>7/3<br>ICOCA</div>
          <div class="pass-cell bus">D9<br>7/4<br>機場車</div>
        </div>
      </div>
    </section>

    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("shinkansen", "fi-md")}<span>分日票券使用明細</span></h2>
        <span class="pill pill-green">D2–D6 周遊券主力</span>
      </div>
      <div class="cards-stack">
        <div class="section-card">
          <h3>${renderIcon("badgeJr", "fi-md")}<span>Day 2 ~ Day 6：JR 關西&廣島地區周遊券 (5日)</span></h3>
          <ul class="bullet-list">
            <li><strong>Day 2 四國週日限定小火車 (6/27)：</strong>周遊券涵蓋「岡山 ⇄ 兒島」。兒島至琴平/宇多津屬 JR 四國區間，且<strong>「麵包超人小火車 1號」為全車綠色車廂指定席</strong>，需另外加購四國段乘車券＋綠色車廂指定席券！</li>
            <li><strong>Day 3 倉敷一日遊 (6/28)：</strong>岡山 ⇄ 倉敷 JR 山陽本線直接刷周遊券進站。</li>
            <li><strong>Day 4 廣島・宮島一日遊 (6/29)：</strong>全行程回本王牌！<strong>岡山 ⇄ 廣島 山陽新幹線 (Nozomi/Sakura/Mizuho)、廣島 ⇄ 宮島口 JR、JR 西日本宮島渡輪、以及廣島觀光循環巴士 Meipuru-pu 全部免費包含在周遊券內</strong>！（登島僅需投 ¥100 宮島訪問稅）。</li>
            <li><strong>Day 5 新幹線跨城大阪 (6/30)：</strong>岡山 ➔ 新大阪 搭乘山陽新幹線，再轉 JR 至新今宮與梅田。若有特大行李記得事先劃位「特大行李放置處附帶席」。</li>
            <li><strong>Day 6 京都鐵道博物館＋鴨川 (7/1)：</strong>周遊券第 5 天到期日！自新今宮/天王寺免費搭 <strong>HARUKA 關空特急或 JR 新快速</strong>往返京都與梅小路京都西站，立省每人 ¥1,900~¥3,500 長途車資！</li>
          </ul>
        </div>

        <div class="section-card">
          <h3>${renderIcon("badgeIcoca", "fi-md")}<span>Day 7 ~ Day 9：ICOCA 與關西機場交通</span></h3>
          <ul class="bullet-list">
            <li><strong>Day 7 日本環球影城 USJ (7/2 週五)：</strong>新今宮 ➔ 西九條 ➔ 環球城站，刷 ICOCA 單程僅 ¥190（來回 ¥380）超便宜！</li>
            <li><strong>Day 8 神戶動物王國＆神戶港 (7/3 週六)：</strong>刷 ICOCA 搭 JR 至「三ノ宮站」，在 Port Liner 三宮站購買「神戶動物王國＋電車來回優惠套票」最划算！</li>
            <li><strong>Day 9 新今宮 ➔ 關西機場 (7/4 週日)：</strong>新今宮站可搭乘<strong>「南海電鐵（空港急行 / 特急 Rapi:t）」</strong>或<strong>「JR 關空快速 / 特急 Haruka」</strong>一班車直達關西機場第一航廈。</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderFlightHotelView() {
  return `
    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("plane", "fi-md")}<span>航班資訊</span></h2>
        <span class="section-note">桃園進岡山 · 關西返桃園</span>
      </div>

      <div class="cards-grid-2">
        <article class="dash-card flight-card">
          <div class="dash-card-top">
            <div class="dash-card-top-left">
              <span class="pill pill-red">去程 IT214</span>
              <span class="dash-card-date">2027/06/26 (六) Day 1</span>
            </div>
            <span class="pill pill-green">已確認</span>
          </div>

          <div class="flight-body">
            <div class="flight-airline-row">
              <span>台灣虎航 Tigerair Taiwan</span>
              <span>桃園 T1 → 岡山</span>
            </div>
            <div class="flight-leg">
              <div class="flight-endpoint">
                <span class="airport-code">TPE</span>
                <span class="flight-time">11:30</span>
                <span class="airport-name">桃園機場 T1</span>
              </div>
              <div class="flight-center">
                <span class="flight-duration-pill">約 2h 35m</span>
                <div class="flight-track-line"><span>${renderIcon("planeRight", "fi-sm")}</span></div>
              </div>
              <div class="flight-endpoint flight-endpoint-right">
                <span class="airport-code">OKJ</span>
                <span class="flight-time">15:05</span>
                <span class="airport-name">岡山桃太郎機場</span>
              </div>
            </div>
          </div>

          <div class="dash-card-foot">
            <ul class="milestone-list">
              <li><span class="ms-time">09:00</span><span>桃園機場第一航廈 (T1) 台灣虎航櫃檯報到託運</span></li>
              <li><span class="ms-time">15:05</span><span>抵達岡山 OKJ，預計約 <strong>15:50～16:05</strong> 完成入境領行李出關</span></li>
              <li><span class="ms-time">16:10–16:40</span><span>搭利木津巴士往 JR 岡山站，約 <strong>17:00</strong> Check-in，<strong>17:30</strong> 後站前晚餐</span></li>
            </ul>
          </div>
        </article>

        <article class="dash-card flight-card">
          <div class="dash-card-top">
            <div class="dash-card-top-left">
              <span class="pill pill-navy">回程 JX823</span>
              <span class="dash-card-date">2027/07/04 (日) Day 9</span>
            </div>
            <span class="pill pill-green">已確認</span>
          </div>

          <div class="flight-body">
            <div class="flight-airline-row">
              <span>星宇航空 STARLUX</span>
              <span>關西 T1 → 桃園 T1</span>
            </div>
            <div class="flight-leg">
              <div class="flight-endpoint">
                <span class="airport-code">KIX</span>
                <span class="flight-time">15:10</span>
                <span class="airport-name">關西機場 T1</span>
              </div>
              <div class="flight-center">
                <span class="flight-duration-pill">約 2h 55m</span>
                <div class="flight-track-line"><span>${renderIcon("planeRight", "fi-sm")}</span></div>
              </div>
              <div class="flight-endpoint flight-endpoint-right">
                <span class="airport-code">TPE</span>
                <span class="flight-time">17:05</span>
                <span class="airport-name">桃園機場 T1</span>
              </div>
            </div>
          </div>

          <div class="dash-card-foot">
            <ul class="milestone-list">
              <li><span class="ms-time">10:30</span><span>ESLEAD Hotel Osaka Ebisu 退房，<strong>11:30–12:00</strong> 左右從大阪出發</span></li>
              <li><span class="ms-time">13:10 前</span><span>抵達關西機場第一航廈 (T1) 辦理報到託運與出境審查</span></li>
              <li><span class="ms-time">17:05</span><span>抵達桃園 T1，領行李出關預計約 <strong>17:45～18:00</strong></span></li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("hotel", "fi-md")}<span>住宿資訊</span></h2>
        <span class="section-note">兩地合計含稅 ¥131,391 · 僅換 1 次飯店</span>
      </div>

      <div class="cards-grid-2">
        <article class="dash-card hotel-card">
          <div class="dash-card-top">
            <div class="dash-card-top-left">
              <span class="pill pill-navy">岡山 4 晚</span>
              <span class="dash-card-date">6/26 – 6/30</span>
            </div>
            <span class="pill pill-green">已訂房</span>
          </div>

          <div class="hotel-body">
            <div>
              <h3 class="hotel-name">Daiwa Roynet Hotel Okayama-Ekimae</h3>
              <div class="hotel-sub">大和 Roynet 岡山站前</div>
            </div>

            <div class="pill-row">
              <span class="pill pill-green">可免費取消</span>
              <span class="pill pill-navy">延後付款</span>
            </div>

            <div class="hotel-spec-grid">
              <div class="hotel-spec-cell">
                <span class="spec-label">入住 / 退房</span>
                <span class="spec-value">2027/06/26 – 06/30</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">房型</span>
                <span class="spec-value">三人房禁菸</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">扣款日</span>
                <span class="spec-value">2027/06/23</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">實際入住</span>
                <span class="spec-value">2 大 3 小</span>
              </div>
              <div class="hotel-spec-cell hotel-spec-cell-full">
                <span class="spec-label">人數計算備註</span>
                <span class="spec-value">訂房以 3 位大人計（小孩與父母同睡免費，實際入住 2 大 3 小）</span>
              </div>
            </div>

            <div>
              <a class="action-btn map-btn" href="https://www.google.com/maps/search/?api=1&query=Daiwa+Roynet+Hotel+Okayama-Ekimae" target="_blank" rel="noopener">${renderIcon("mapPin", "fi-sm")}<span>Google 地圖導航</span></a>
            </div>

            <div class="memo-block">
              <label class="memo-label">訂房紀錄 / 個人備註（自動儲存）</label>
              <textarea
                class="notes-textarea"
                rows="2"
                oninput="updateHotelInfo('okayama', this.value)"
              >${escapeHtml(state.hotelNames.okayama)}</textarea>
            </div>
          </div>

          <div class="hotel-price-bar">
            <div class="hotel-price-meta">
              <span class="hotel-price-label">4 晚含稅總價</span>
              <span class="hotel-price-note">扣款日 2027/06/23</span>
            </div>
            <strong class="hotel-price">¥80,775</strong>
          </div>
        </article>

        <article class="dash-card hotel-card">
          <div class="dash-card-top">
            <div class="dash-card-top-left">
              <span class="pill pill-navy">大阪 4 晚</span>
              <span class="dash-card-date">6/30 – 7/4</span>
            </div>
            <div class="pill-group">
              <span class="pill pill-green">已訂房</span>
              <span class="pill pill-amber">追蹤跌價</span>
            </div>
          </div>

          <div class="hotel-body">
            <div>
              <h3 class="hotel-name">ESLEAD Hotel Osaka Ebisu</h3>
              <div class="hotel-sub">大阪惠美須・新今宮周邊</div>
            </div>

            <div class="pill-row">
              <span class="pill pill-green">可免費取消</span>
              <span class="pill pill-navy">延後付款</span>
            </div>

            <div class="hotel-spec-grid">
              <div class="hotel-spec-cell">
                <span class="spec-label">入住 / 退房</span>
                <span class="spec-value">2027/06/30 – 07/04</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">房型</span>
                <span class="spec-value">Deluxe Family Room</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">實際入住</span>
                <span class="spec-value">2 大 3 小</span>
              </div>
              <div class="hotel-spec-cell">
                <span class="spec-label">訂單號</span>
                <span class="spec-value mono-num">1808436210</span>
              </div>
              <div class="hotel-spec-cell hotel-spec-cell-full">
                <span class="spec-label">最新追蹤基準價</span>
                <span class="spec-value spec-value-amber">¥49,948（繼續追蹤跌價）</span>
              </div>
            </div>

            <div>
              <a class="action-btn map-btn" href="https://www.google.com/maps/search/?api=1&query=ESLEAD+Hotel+Osaka+Ebisu" target="_blank" rel="noopener">${renderIcon("mapPin", "fi-sm")}<span>Google 地圖導航</span></a>
            </div>

            <div class="memo-block">
              <label class="memo-label">訂房紀錄 / 個人備註（自動儲存）</label>
              <textarea
                class="notes-textarea"
                rows="2"
                oninput="updateHotelInfo('osaka', this.value)"
              >${escapeHtml(state.hotelNames.osaka)}</textarea>
            </div>
          </div>

          <div class="hotel-price-bar">
            <div class="hotel-price-meta">
              <span class="hotel-price-label">4 晚含稅訂房價</span>
              <span class="hotel-price-note">最新基準 ¥49,948</span>
            </div>
            <strong class="hotel-price">¥50,616</strong>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderChecklistView() {
  const doneCount = state.checklist.filter((c) => c.done).length;
  const totalCount = state.checklist.length;

  const itemsHtml = state.checklist
    .map(
      (c) => `
      <label class="checklist-item ${c.done ? "done" : ""}">
        <input class="checklist-native-input" type="checkbox" ${c.done ? "checked" : ""} onchange="toggleChecklist('${c.id}')" />
        <span class="checklist-custom-box" aria-hidden="true">
          ${c.done ? renderIcon("checkCircle", "fi-md") : renderIcon("uncheckBox", "fi-md")}
        </span>
        <span class="checklist-text">
          ${c.icon ? renderIcon(c.icon, "fi-sm") : ""}
          <span>${escapeHtml(c.text)}</span>
        </span>
      </label>
    `
    )
    .join("");

  return `
    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("checkCircle", "fi-md")}<span>行前待辦與必備票券清單</span></h2>
        <span class="pill ${doneCount === totalCount && totalCount > 0 ? "pill-green" : "pill-navy"}">已完成 ${doneCount} / ${totalCount}</span>
      </div>

      <div class="section-card">
        <div>${itemsHtml}</div>
        <div class="checklist-add-row">
          <input
            id="newChecklistInput"
            class="checklist-add-input"
            type="text"
            placeholder="新增待辦事項或行李清單..."
          />
          <button class="btn-primary" onclick="addChecklistItem()">新增</button>
        </div>
      </div>
    </section>

    <section class="dashboard-section">
      <div class="section-header">
        <h2>${renderIcon("settings", "fi-md")}<span>旅遊手冊設定</span></h2>
      </div>

      <div class="section-card">
        <p class="card-lead">
          所有打勾進度、Day 6 方案選擇、飯店備註與新增行程皆會自動儲存在您的瀏覽器中。
        </p>
        <button class="btn-secondary btn-icon-full" onclick="resetDefaultData()">
          ${renderIcon("refresh", "fi-sm")}
          <span>重置所有狀態回預設行程</span>
        </button>
      </div>
    </section>
  `;
}

function renderMainContent() {
  const main = document.getElementById("mainContainer");
  const daySelectorWrap = document.getElementById("daySelectorWrap");
  if (!main) return;

  if (state.activeTab === "itinerary") {
    daySelectorWrap.style.display = "block";
    main.innerHTML = renderItineraryView();
  } else {
    daySelectorWrap.style.display = "none";
    if (state.activeTab === "pass") {
      main.innerHTML = renderPassView();
    } else if (state.activeTab === "flightHotel") {
      main.innerHTML = renderFlightHotelView();
    } else if (state.activeTab === "checklist") {
      main.innerHTML = renderChecklistView();
    }
  }

  // 更新底部導覽列 Active 狀態
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });
}

function renderAll() {
  updateCountdown();
  renderDayPills();
  renderMainContent();
}

window.addEventListener("DOMContentLoaded", () => {
  renderAll();
});
