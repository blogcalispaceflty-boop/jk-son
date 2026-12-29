import React, { useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { Mail, MailCheck, MailX, Plus, Pencil, Trash2, X } from "lucide-react";
import AdminLayout from "../../../Layouts/AdminLayout";

const base = "rounded-xl border border-secondary bg-background text-heading dark:border-[#35332D] dark:bg-[#1A1916] dark:text-[#F5F1E8]";
const input = `${base} mt-2 w-full px-3 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20`;
const empty = { name: "", email: "", is_active: true };
const url = "/admin/contact-email-recipients";

export default function Index({ recipients, stats }) {
    const [editor, setEditor] = useState(null);
    const [busy, setBusy] = useState(null);
    const form = useForm(empty);
    const flash = usePage().props.flash || {};
    const items = recipients?.data ?? [];
    const open = (item = null) => {
        form.clearErrors();
        form.setData(item ? { name: item.name, email: item.email, is_active: Boolean(item.is_active) } : { ...empty });
        setEditor(item ? item.id : "new");
    };
    const close = () => { setEditor(null); form.clearErrors(); form.reset(); };
    const save = (e) => {
        e.preventDefault();
        const options = { preserveScroll: true, onSuccess: close };
        if (editor === "new") form.post(url, options);
        else form.put(`${url}/${editor}`, options);
    };
    const toggle = (item) => {
        setBusy(item.id);
        router.patch(`${url}/${item.id}/toggle`, {}, { preserveScroll: true, onFinish: () => setBusy(null) });
    };
    const remove = (item) => {
        if (!window.confirm(`Delete ${item.email} from contact recipients?`)) return;
        setBusy(item.id);
        router.delete(`${url}/${item.id}`, { preserveScroll: true, onFinish: () => setBusy(null) });
    };

    return (
        <AdminLayout title="Contact Email Recipients">
            <Head title="Contact Email Recipients" />
            <div className="space-y-6 bg-background p-1 pb-8 text-heading dark:bg-[#11110F] dark:text-[#F5F1E8]">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div><p className="text-xs font-semibold uppercase tracking-widest text-accent">Contact management</p><h1 className="mt-2 font-serif text-3xl font-semibold">Email Recipients</h1><p className="mt-2 text-sm text-text dark:text-[#A7A195]">Manage who receives new Contact Us inquiries.</p></div>
                    <button type="button" onClick={() => open()} className="inline-flex items-center gap-2 rounded-xl bg-heading px-5 py-3 text-sm font-semibold text-background dark:bg-primary dark:text-heading"><Plus size={17} /> Add Recipient</button>
                </header>
                {flash.success && <p role="status" className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400">{flash.success}</p>}
                <div className="grid gap-4 sm:grid-cols-3">
                    {[{label:"Total recipients",value:stats?.total,Icon:Mail},{label:"Active",value:stats?.active,Icon:MailCheck},{label:"Inactive",value:stats?.inactive,Icon:MailX}].map(({label,value,Icon}) => <div key={label} className={`${base} flex items-center justify-between p-5`}><div><p className="text-xs text-text dark:text-[#A7A195]">{label}</p><p className="mt-2 text-3xl font-semibold">{value ?? 0}</p></div><span className="rounded-xl bg-primary/10 p-3 text-accent"><Icon size={22}/></span></div>)}
                </div>
                {stats?.active === 0 && <p role="alert" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-300">No active recipients. The public contact form cannot send messages until a recipient is activated.</p>}
                {editor !== null && <section className={`${base} p-5 sm:p-6`}>
                    <div className="mb-5 flex items-center justify-between"><h2 className="font-serif text-xl">{editor === "new" ? "Add Recipient" : "Edit Recipient"}</h2><button type="button" aria-label="Close editor" disabled={form.processing} onClick={close} className="rounded-lg p-2 hover:bg-secondary/30"><X size={20}/></button></div>
                    <form onSubmit={save} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div><label htmlFor="recipient-name" className="text-sm font-medium">Name</label><input id="recipient-name" className={input} value={form.data.name} onChange={e=>form.setData("name",e.target.value)} maxLength={150} required placeholder="Management"/>{form.errors.name && <p className="mt-1 text-xs text-red-600">{form.errors.name}</p>}</div>
                            <div><label htmlFor="recipient-email" className="text-sm font-medium">Email address</label><input id="recipient-email" type="email" className={input} value={form.data.email} onChange={e=>form.setData("email",e.target.value)} maxLength={255} required placeholder="name@example.com"/>{form.errors.email && <p className="mt-1 text-xs text-red-600">{form.errors.email}</p>}</div>
                        </div>
                        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.data.is_active} onChange={e=>form.setData("is_active",e.target.checked)} className="rounded border-secondary accent-current"/> Receive contact emails</label>
                        {form.errors.is_active && <p className="text-xs text-red-600">{form.errors.is_active}</p>}
                        <div className="flex justify-end gap-2"><button type="button" disabled={form.processing} onClick={close} className={`${base} px-4 py-2.5 text-sm`}>Cancel</button><button disabled={form.processing} className="rounded-xl bg-heading px-5 py-2.5 text-sm text-background disabled:opacity-50 dark:bg-primary dark:text-heading">{form.processing ? "Saving..." : "Save Recipient"}</button></div>
                    </form>
                </section>}
                <section className={`${base} overflow-hidden`}>
                    <div className="border-b border-secondary/50 p-5"><h2 className="font-serif text-xl">Recipient list</h2><p className="mt-1 text-xs text-text dark:text-[#A7A195]">Only active addresses receive form notifications.</p></div>
                    <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-secondary/15 text-xs uppercase tracking-wide"><tr><th className="p-4">Name</th><th className="p-4">Email address</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-secondary/40">
                        {items.map(item=><tr key={item.id} className="transition hover:bg-secondary/10"><td className="p-4 font-medium">{item.name}</td><td className="break-all p-4">{item.email}</td><td className="p-4"><button type="button" role="switch" aria-checked={Boolean(item.is_active)} aria-label={`Email delivery for ${item.name}`} disabled={busy!==null||form.processing} onClick={()=>toggle(item)} className="inline-flex items-center gap-2 disabled:opacity-50"><span className={`relative h-5 w-9 rounded-full transition ${item.is_active?"bg-green-600":"bg-text/30"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${item.is_active?"left-[18px]":"left-0.5"}`}/></span><span className="text-xs">{item.is_active?"Active":"Inactive"}</span></button></td><td className="p-4"><div className="flex justify-end gap-2"><button type="button" disabled={busy!==null||form.processing} onClick={()=>open(item)} aria-label={`Edit ${item.name}`} className="rounded-lg border border-secondary p-2 text-accent hover:bg-secondary/20"><Pencil size={15}/></button><button type="button" disabled={busy!==null||form.processing} onClick={()=>remove(item)} aria-label={`Delete ${item.name}`} className="rounded-lg border border-red-500/30 p-2 text-red-600 hover:bg-red-500/10 dark:text-red-400"><Trash2 size={15}/></button></div></td></tr>)}
                        {!items.length && <tr><td colSpan={4} className="p-12 text-center text-text dark:text-[#A7A195]">No email recipients. Add an address to receive contact messages.</td></tr>}
                    </tbody></table></div>
                    {recipients?.last_page>1 && <nav aria-label="Recipients pagination" className="flex flex-wrap justify-center gap-2 border-t border-secondary/50 p-4">{recipients.links.map((link,i)=>{const label=link.label.replace(/&laquo;|&raquo;/g,"").replace(/<[^>]*>/g,"").trim();return link.url?<Link key={i} href={link.url} preserveScroll aria-current={link.active?"page":undefined} className={`rounded-lg border px-3 py-2 text-xs ${link.active?"border-accent bg-accent text-background":"border-secondary hover:border-accent"}`}>{label}</Link>:<span key={i} className="px-3 py-2 text-xs opacity-50">{label}</span>;})}</nav>}
                </section>
            </div>
        </AdminLayout>
    );
}
