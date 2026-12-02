import { useCallback, useEffect, useState } from "react";

// Tema claro/escuro: guarda a escolha e troca o data-theme do <html> (os tokens fazem o resto).
export function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.theme || "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    try { localStorage.setItem("tema", tema); } catch { /* sem armazenamento: vale só nesta visita */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tema === "dark" ? "#0c0e12" : "#f4f1ea"); // les-ok: theme-color do navegador não aceita var()
  }, [tema]);
  const alternar = useCallback(() => setTema((t) => (t === "dark" ? "light" : "dark")), []);
  return { tema, alternar };
}

// Convite de instalação do PWA: o navegador avisa (beforeinstallprompt) e o botão "Instalar" dispara o pedido.
export function useInstalar() {
  const [evento, setEvento] = useState(null);
  useEffect(() => {
    const aoOferecer = (e) => { e.preventDefault(); setEvento(e); };
    const aoInstalar = () => setEvento(null);
    window.addEventListener("beforeinstallprompt", aoOferecer);
    window.addEventListener("appinstalled", aoInstalar);
    return () => { window.removeEventListener("beforeinstallprompt", aoOferecer); window.removeEventListener("appinstalled", aoInstalar); };
  }, []);
  const instalar = useCallback(async () => { await evento?.prompt(); setEvento(null); }, [evento]);
  return { podeInstalar: Boolean(evento), instalar };
}

// Sem internet: a tela avisa em vez de falhar em silêncio (estado "offline").
export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return online;
}
