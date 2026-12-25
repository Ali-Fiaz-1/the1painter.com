import { requireAdmin } from "@/lib/cms/auth";
import { seoSettings } from "@/lib/cms/public";
import { KINDS } from "@/lib/cms/types";
import { logout } from "../actions.srv";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { csrf } = await requireAdmin();
  const { discourage } = await seoSettings();
  const menu: [string, string][] = [
    ["Overview", "/admin"],
    ...KINDS.map((k): [string, string] => [k.label, `/admin/content/${k.type}`]),
    ["Home page", "/admin/settings/home"],
    ["Menus", "/admin/settings/menu"],
    ["Business details", "/admin/settings/business"],
    ["Media", "/admin/media"],
    ["SEO tools", "/admin/seo"],
    ["Redirects and 404s", "/admin/redirects"],
    ["Suggestions", "/admin/suggestions"],
    ["Enquiries", "/admin/enquiries"],
    ["Activity", "/admin/activity"],
  ];
  return (
    <div className="md:flex">
      <aside className="bg-neutral-900 p-3 text-white md:min-h-screen md:w-56 md:shrink-0">
        <p className="px-2 py-2 font-bold">The Number 1 Painter</p>
        {/* Plain links load the page afresh, which also closes the phone menu. */}
        <input id="menu" type="checkbox" className="peer sr-only" />
        <label htmlFor="menu" className="block min-h-11 cursor-pointer content-center rounded-lg border border-white/30 px-4 text-sm peer-focus-visible:ring-2 md:hidden">Menu</label>
        <div className="hidden peer-checked:block md:block">
          <nav aria-label="Dashboard" className="mt-2">
            {menu.map(([name, href]) => <a key={href} href={href} className="block min-h-11 content-center rounded-lg px-3 text-sm hover:bg-white/10">{name}</a>)}
          </nav>
          <form action={logout} className="mt-3">
            <input type="hidden" name="csrf" value={csrf} />
            <button className="min-h-11 rounded-lg border border-white/30 px-4 text-sm">Sign out</button>
          </form>
          <a href="/" target="_blank" rel="noopener" className="mt-2 block px-3 py-2 text-sm underline">View the website</a>
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">
        {discourage && <p className="mb-4 rounded-lg bg-amber-200 p-3 text-sm font-bold">Search engines are being told not to index this site. Switch this off in SEO tools before launch.</p>}
        {children}
      </div>
    </div>
  );
}
