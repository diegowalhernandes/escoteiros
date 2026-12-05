import seedNoticias from "./data/noticias.json";
import seedEventos from "./data/eventos.json";

const KEY = "ueb-demo-posts-v1";
const AUTH = "ueb-demo-auth";
export const DEMO_PASSWORD = "escoteiros";

function seed() {
  return {
    noticias: seedNoticias,
    eventos: seedEventos,
  };
}

export function loadPosts() {
  try {
    const saved = localStorage.getItem(KEY);
    if (!saved) return seed();
    const data = JSON.parse(saved);
    if (!Array.isArray(data.noticias) || !Array.isArray(data.eventos)) return seed();
    return data;
  } catch {
    return seed();
  }
}

export function savePosts(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetPosts() {
  localStorage.removeItem(KEY);
}

export function byDate(items) {
  return items.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

export function media(src) {
  if (!src) return "";
  if (src.startsWith("data:") || src.startsWith("http") || src.startsWith("/")) return src;
  return `/${src.replace(/^\//, "")}`;
}

export function formatDate(iso) {
  const parts = String(iso || "").split("-");
  if (parts.length !== 3) return iso || "";
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function slugify(text) {
  const map = { á: "a", à: "a", ã: "a", â: "a", é: "e", ê: "e", í: "i", ó: "o", ô: "o", õ: "o", ú: "u", ç: "c" };
  const base = text
    .toLowerCase()
    .replace(/[áàãâéêíóôõúç]/g, (char) => map[char] || char)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return base || "publicacao";
}

export function uniqueSlug(items, base, current = "") {
  const taken = new Set(items.filter((item) => item.slug !== current).map((item) => item.slug));
  let slug = base;
  let n = 2;
  while (taken.has(slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}

export function isAuthed() {
  return sessionStorage.getItem(AUTH) === "1";
}

export function login(password) {
  if (password !== DEMO_PASSWORD) return false;
  sessionStorage.setItem(AUTH, "1");
  return true;
}

export function logout() {
  sessionStorage.removeItem(AUTH);
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      const max = 1100;
      const scale = Math.min(1, max / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Não foi possível ler a imagem."));
    };
    image.src = url;
  });
}
