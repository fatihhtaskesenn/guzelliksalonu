"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Laptop,
  Loader2,
  Sparkles,
} from "lucide-react";
import {
  getLoginBarbersAction,
  loginAdminAction,
} from "@/app/actions/admin";
import { cn } from "@/lib/utils/cn";

type LoginTarget =
  | { loginType: "manager"; barberId: "" }
  | { loginType: "kasa"; barberId: "" }
  | { loginType: "barber"; barberId: string };

function getInitial(name: string): string {
  const clean = name.trim();
  return clean ? clean.charAt(0).toLocaleUpperCase("tr-TR") : "U";
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [barbers, setBarbers] = useState<Array<{ id: string; name: string }>>(
    []
  );
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getLoginBarbersAction().then((res) => {
      if (active) setBarbers(res);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleDirectLogin = async (target: LoginTarget) => {
    if (loadingId) return;
    setServerError(null);
    const id =
      target.loginType === "manager"
        ? "manager"
        : target.loginType === "kasa"
          ? "kasa"
          : target.barberId;
    setLoadingId(id);

    const res = await loginAdminAction({
      login_type: target.loginType,
      barber_id: target.barberId,
      password: "",
    });

    if (!res.success) {
      setLoadingId(null);
      setServerError(res.message);
      return;
    }

    router.push(
      target.loginType === "kasa" ? "/admin/kasa" : "/admin/randevular"
    );
    router.refresh();
  };

  const staffSpecialists = barbers.filter(
    (b) =>
      b.id !== "barber-manager" &&
      b.name.trim().toLocaleLowerCase("tr-TR") !== "yönetici"
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        {/* Güzellik Salonu Logo & Subtitle */}
        <div className="text-center space-y-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/guzelliksalonu-logo.png"
            alt="Güzellik Salonu"
            className="mx-auto w-56 sm:w-64 h-auto object-contain mix-blend-multiply select-none"
          />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            <Sparkles className="h-3 w-3" />
            Yönetim & Randevu Paneli
          </div>
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-2xl border border-red-300 bg-red-50 p-3.5 text-center text-sm font-medium text-red-700"
          >
            {serverError}
          </div>
        )}

        {/* Featured Manager Card */}
        <button
          type="button"
          disabled={Boolean(loadingId)}
          onClick={() =>
            handleDirectLogin({ loginType: "manager", barberId: "" })
          }
          className={cn(
            "group relative flex w-full items-center justify-between gap-4 rounded-3xl border border-brand/25 bg-gradient-to-r from-brand to-brand-hover p-5 text-left text-white shadow-[0_18px_40px_-12px_rgba(209,91,130,0.45)] transition-all duration-300 cursor-pointer",
            "hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-12px_rgba(209,91,130,0.55)] active:scale-[0.98]",
            loadingId && loadingId !== "manager" && "opacity-60"
          )}
        >
          <div className="flex items-center gap-4 min-w-0">
            <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-xs">
              {loadingId === "manager" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Crown className="h-6 w-6" />
              )}
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="font-display text-xl font-bold truncate">
                Yönetici Paneli
              </p>
              <p className="text-xs font-medium text-white/85">
                Tüm randevular, hizmetler ve ayarlar
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-white/80 transition-transform group-hover:translate-x-1" />
        </button>

        {/* Staff Specialist Cards */}
        {staffSpecialists.length > 0 && (
          <div className="space-y-2.5">
            <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Uzman Girişi
            </p>
            <div className="grid grid-cols-2 gap-3">
              {staffSpecialists.map((specialist) => {
                const isLoading = loadingId === specialist.id;
                return (
                  <button
                    key={specialist.id}
                    type="button"
                    disabled={Boolean(loadingId)}
                    onClick={() =>
                      handleDirectLogin({
                        loginType: "barber",
                        barberId: specialist.id,
                      })
                    }
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border border-brand/15 bg-white/90 p-3.5 text-left shadow-[0_8px_22px_rgba(184,74,106,0.08)] backdrop-blur-sm transition-all duration-200 cursor-pointer",
                      "hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white hover:shadow-[0_12px_26px_rgba(184,74,106,0.14)] active:scale-[0.98]",
                      loadingId && !isLoading && "opacity-60"
                    )}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 font-display text-base font-bold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        getInitial(specialist.name)
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink truncate">
                        {specialist.name}
                      </p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                        Uzman
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Kasa Paneli */}
        <button
          type="button"
          disabled={Boolean(loadingId)}
          onClick={() =>
            handleDirectLogin({ loginType: "kasa", barberId: "" })
          }
          className={cn(
            "group flex w-full items-center justify-between rounded-2xl border border-brand/20 bg-white/90 px-5 py-4 shadow-[0_8px_22px_rgba(184,74,106,0.08)] backdrop-blur-sm transition-all cursor-pointer",
            "hover:-translate-y-0.5 hover:border-brand/45 hover:bg-white hover:shadow-[0_12px_26px_rgba(184,74,106,0.14)] active:scale-[0.98]",
            loadingId && loadingId !== "kasa" && "opacity-60"
          )}
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
              {loadingId === "kasa" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Laptop className="h-5 w-5" />
              )}
            </span>
            <div className="text-left">
              <p className="font-display text-sm font-bold text-ink">
                Kasa Paneli
              </p>
              <p className="text-[11px] font-medium text-ink-muted">
                Bugünkü tüm uzmanların işlemleri ve günlük kasa
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-brand/70 transition-transform group-hover:translate-x-0.5" />
        </button>

        {/* Bottom Helper & Back Link */}
        <div className="text-center space-y-2.5 pt-1">
          <p className="text-xs text-ink-muted">
            Giriş yapmak için ilgili panele veya uzman adına dokunun
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
