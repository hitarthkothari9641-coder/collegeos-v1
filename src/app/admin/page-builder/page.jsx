"use client";

import { useState } from "react";

const components = [
  { icon: "view_carousel", name: "Hero Section" },
  { icon: "dashboard", name: "Card Grid" },
  { icon: "edit_note", name: "Rich Text" },
  { icon: "contact_page", name: "Contact Form" },
  { icon: "image", name: "Gallery" },
  { icon: "format_quote", name: "Testimonials" },
  { icon: "map", name: "Map Embed" },
];

export default function AdminPageBuilder() {
  const [canvas, setCanvas] = useState(["Hero Section", "Card Grid", "Contact Form"]);
  const [metaTitle, setMetaTitle] = useState("Welcome — College OS");
  const [metaDesc, setMetaDesc] = useState("The leading institution management platform...");
  const [slug, setSlug] = useState("/home");

  const addToCanvas = (name) => setCanvas([...canvas, name]);
  const removeFromCanvas = (i) => setCanvas(canvas.filter((_, idx) => idx !== i));

  return (<>
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Content Management</span>
        <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">Page Builder</h2>
        <p className="text-on-surface-variant font-medium mt-2 max-w-md">Drag-and-drop page builder for institution websites with SEO management.</p>
      </div>
      <button className="bg-primary text-on-primary font-bold px-6 py-3 flex items-center gap-2 text-sm hover:opacity-90 active:scale-95"><span className="material-symbols-outlined text-lg">add</span>NEW PAGE</button>
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="bg-surface-container-low p-6 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest">Components</h3>
        {components.map(comp => (
          <div key={comp.name} onClick={() => addToCanvas(comp.name)} className="flex items-center gap-3 p-3 bg-surface-container-lowest border border-outline-variant/20 cursor-pointer hover:border-black transition-colors">
            <span className="material-symbols-outlined text-primary">{comp.icon}</span>
            <span className="text-sm font-medium">{comp.name}</span>
            <span className="material-symbols-outlined text-stone-300 text-sm ml-auto">add</span>
          </div>
        ))}
      </div>

      <div className="lg:col-span-2 bg-surface-container-lowest border border-stone-200 min-h-[500px] p-8 space-y-4">
        {canvas.map((item, i) => {
          const comp = components.find(c => c.name === item);
          return (
            <div key={i} className="border-2 border-dashed border-stone-200 p-8 text-center bg-stone-50/50 relative group hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-4xl text-stone-300">{comp?.icon || "widgets"}</span>
              <p className="text-sm text-stone-400 mt-2">{item} Component</p>
              <button onClick={() => removeFromCanvas(i)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-stone-400 hover:text-error transition-all">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          );
        })}
        {canvas.length === 0 && <p className="text-center text-stone-400 text-sm py-20">Click components to add them here</p>}
      </div>

      <div className="space-y-6">
        <div className="bg-surface-container-low p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest">SEO Settings</h3>
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Meta Title</label>
            <input value={metaTitle} onChange={e => setMetaTitle(e.target.value)} className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/20 text-sm focus:ring-0 focus:border-black" /></div>
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Meta Description</label>
            <textarea value={metaDesc} onChange={e => setMetaDesc(e.target.value)} className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/20 text-sm focus:ring-0 focus:border-black h-20 resize-none" /></div>
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Slug</label>
            <input value={slug} onChange={e => setSlug(e.target.value)} className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant/20 text-sm focus:ring-0 focus:border-black" /></div>
        </div>
        <button className="w-full bg-primary text-on-primary py-3 font-bold text-xs uppercase tracking-widest">Publish Page</button>
      </div>
    </section>
  </>);
}
