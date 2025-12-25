import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";

type Lang = "ar" | "de";

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm opacity-80">{label}</span>
      <input
        className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400/50"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default function Admin() {
  const [code, setCode] = useState("");
  const [isAuthed, setIsAuthed] = useState(() => !!localStorage.getItem("adminToken"));
  const [activeTab, setActiveTab] = useState<"settings" | "products" | "orders">("settings");
  const [lang, setLang] = useState<Lang>("de");

  const loginMutation = trpc.admin.login.useMutation();
  const settingsQuery = trpc.admin.settings.list.useQuery(undefined, { enabled: isAuthed });
  const upsertSetting = trpc.admin.settings.upsert.useMutation();

  const productsQuery = trpc.admin.products.list.useQuery(undefined, { enabled: isAuthed });
  const upsertProduct = trpc.admin.products.upsert.useMutation();
  const deleteProduct = trpc.admin.products.delete.useMutation();

  const ordersQuery = trpc.admin.orders.list.useQuery(undefined, { enabled: isAuthed });

  const settingsByKey = useMemo(() => {
    const map = new Map<string, any>();
    (settingsQuery.data || []).forEach((s: any) => map.set(s.key, s));
    return map;
  }, [settingsQuery.data]);

  const getSettingValue = (key: string) => settingsByKey.get(key)?.value ?? "";

  const saveSetting = async (key: string, value: string, category: string, language?: string | null) => {
    await upsertSetting.mutateAsync({ key, value, category, language: language ?? null });
    await settingsQuery.refetch();
  };

  const onLogin = async () => {
    const res = await loginMutation.mutateAsync({ code });
    localStorage.setItem("adminToken", res.token);
    setIsAuthed(true);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setIsAuthed(false);
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05070a] text-white p-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm opacity-80 mt-2">أدخل الكود السري للدخول / Geheimcode eingeben</p>
          <div className="mt-4 flex gap-2">
            <input
              className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400/50"
              placeholder="Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              type="password"
            />
            <button
              className="rounded-xl bg-cyan-500/80 px-4 py-2 text-sm font-semibold hover:bg-cyan-500"
              onClick={onLogin}
              disabled={loginMutation.isPending}
            >
              دخول
            </button>
          </div>
          {loginMutation.error ? (
            <p className="mt-3 text-sm text-red-300">الكود غير صحيح / Code falsch</p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070a] text-white p-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <div className="flex items-center gap-2">
            <button
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
              onClick={() => setLang(lang === "de" ? "ar" : "de")}
            >
              {lang === "de" ? "Deutsch" : "العربية"}
            </button>
            <button
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          {[
            ["settings", "Settings"],
            ["products", "Products"],
            ["orders", "Orders"],
          ].map(([k, label]) => (
            <button
              key={k}
              className={
                "rounded-xl px-4 py-2 text-sm border border-white/15 " +
                (activeTab === (k as any) ? "bg-cyan-500/20" : "bg-white/5 hover:bg-white/10")
              }
              onClick={() => setActiveTab(k as any)}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "settings" ? (
          <div className="mt-6 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Contact & Links</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label={lang === "de" ? "Telefon" : "الهاتف"}
                value={getSettingValue("contact.phone")}
                onChange={(v) => saveSetting("contact.phone", v, "contact")}
              />
              <Field
                label={lang === "de" ? "E-Mail" : "الإيميل"}
                value={getSettingValue("contact.email")}
                onChange={(v) => saveSetting("contact.email", v, "contact")}
              />
              <Field
                label={lang === "de" ? "WhatsApp Link" : "رابط واتساب"}
                value={getSettingValue("contact.whatsapp")}
                onChange={(v) => saveSetting("contact.whatsapp", v, "contact")}
              />
              <Field
                label={lang === "de" ? "Instagram Link" : "رابط إنستغرام"}
                value={getSettingValue("social.instagram")}
                onChange={(v) => saveSetting("social.instagram", v, "social")}
              />
            </div>

            <h2 className="text-lg font-semibold mt-4">Texts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label={lang === "de" ? "Hero Titel (DE)" : "عنوان الهيرو (AR)"}
                value={getSettingValue(lang === "de" ? "text.heroTitle.de" : "text.heroTitle.ar")}
                onChange={(v) =>
                  saveSetting(lang === "de" ? "text.heroTitle.de" : "text.heroTitle.ar", v, "text", lang)
                }
              />
              <Field
                label={lang === "de" ? "Hero Untertitel (DE)" : "وصف الهيرو (AR)"}
                value={getSettingValue(lang === "de" ? "text.heroSubtitle.de" : "text.heroSubtitle.ar")}
                onChange={(v) =>
                  saveSetting(
                    lang === "de" ? "text.heroSubtitle.de" : "text.heroSubtitle.ar",
                    v,
                    "text",
                    lang
                  )
                }
              />
            </div>

            <p className="text-xs opacity-70 mt-2">
              Tip: You can add any new key you want. The website can be updated later to read these settings.
            </p>
          </div>
        ) : null}

        {activeTab === "products" ? (
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Products</h2>
              <button
                className="rounded-xl bg-cyan-500/80 px-4 py-2 text-sm font-semibold hover:bg-cyan-500"
                onClick={async () => {
                  await upsertProduct.mutateAsync({
                    name: "New Product",
                    price: 1000,
                    currency: "EUR",
                    productType: "book",
                    isActive: 0,
                  });
                  await productsQuery.refetch();
                }}
              >
                + Add
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              {(productsQuery.data || []).map((p: any) => (
                <div key={p.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold">#{p.id} — {p.name}</div>
                    <button
                      className="rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-1 text-xs hover:bg-red-500/20"
                      onClick={async () => {
                        if (!confirm("Delete product?")) return;
                        await deleteProduct.mutateAsync({ id: p.id });
                        await productsQuery.refetch();
                      }}
                    >
                      Delete
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Field label="Name" value={p.name || ""} onChange={(v) => (p.name = v)} />
                    <Field label="Name (DE)" value={p.nameDe || ""} onChange={(v) => (p.nameDe = v)} />
                    <Field label="Name (AR)" value={p.nameAr || ""} onChange={(v) => (p.nameAr = v)} />
                    <Field label="Price (cents)" value={String(p.price ?? "")} onChange={(v) => (p.price = Number(v || 0))} />
                    <Field label="File URL" value={p.fileUrl || ""} onChange={(v) => (p.fileUrl = v)} />
                    <Field label="Active (1/0)" value={String(p.isActive ?? 1)} onChange={(v) => (p.isActive = Number(v || 0))} />
                  </div>

                  <div className="mt-3 flex justify-end">
                    <button
                      className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
                      onClick={async () => {
                        await upsertProduct.mutateAsync({
                          id: p.id,
                          name: p.name,
                          nameDe: p.nameDe,
                          nameAr: p.nameAr,
                          price: Number(p.price),
                          currency: p.currency ?? "EUR",
                          fileUrl: p.fileUrl,
                          fileKey: p.fileKey,
                          productType: p.productType ?? "book",
                          isActive: Number(p.isActive ?? 1),
                          description: p.description,
                          descriptionDe: p.descriptionDe,
                          descriptionAr: p.descriptionAr,
                          originalPrice: p.originalPrice,
                        });
                        await productsQuery.refetch();
                        alert("Saved");
                      }}
                      disabled={upsertProduct.isPending}
                    >
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "orders" ? (
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Orders</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="opacity-80">
                  <tr>
                    <th className="text-left py-2 pr-4">ID</th>
                    <th className="text-left py-2 pr-4">Email</th>
                    <th className="text-left py-2 pr-4">Status</th>
                    <th className="text-left py-2 pr-4">Amount</th>
                    <th className="text-left py-2 pr-4">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {(ordersQuery.data || []).map((o: any) => (
                    <tr key={o.id} className="border-t border-white/10">
                      <td className="py-2 pr-4">{o.id}</td>
                      <td className="py-2 pr-4">{o.customerEmail}</td>
                      <td className="py-2 pr-4">{o.paymentStatus}</td>
                      <td className="py-2 pr-4">{(o.amount ?? 0) / 100} {o.currency}</td>
                      <td className="py-2 pr-4">{String(o.createdAt ?? "")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
