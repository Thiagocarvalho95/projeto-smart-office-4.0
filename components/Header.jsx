"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUser, logoutUser } from "@/lib/auth";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const out = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <header className="border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          Smart Office 4.0
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/projects">Projetos</Link>
          <Link href="/iot">IoT</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/reports">Relatórios</Link>
          <Link href="/bi">BI</Link>
          {!user ? (
            <>
              <Link href="/(auth)/login" className="underline">Entrar</Link>
              <Link href="/(auth)/cadastro" className="underline">Cadastrar</Link>
            </>
          ) : (
            <button onClick={out} className="underline">
              Sair ({user?.email})
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
