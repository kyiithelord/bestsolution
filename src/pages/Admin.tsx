import { useMemo, useState } from "react";
import { useSiteConfig } from "@/lib/site-config";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth, RequirePermission } from "@/lib/auth";

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center py-2">
    <div className="text-sm text-muted-foreground">{label}</div>
    <div className="md:col-span-2">{children}</div>
  </div>
);

export default function Admin() {
  const { config, setConfig, resetConfig, exportConfig, importConfig } = useSiteConfig();
  const { users, roles, createRole, updateRole, deleteRole, createUser, updateUser, assignRoles, hasPermission, createInvite } = useAuth();
  const [importError, setImportError] = useState<string | null>(null);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRoleIds, setInviteRoleIds] = useState<string[]>([]);
  const [inviteLink, setInviteLink] = useState<string>("");

  // Media helpers
  function addMedia(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const id = `media_${Math.random().toString(36).slice(2, 10)}`;
      const name = file.name;
      const dataUrl = reader.result as string;
      setConfig({ ...config, media: [...(config.media || []), { id, name, dataUrl }] });
    };
    reader.readAsDataURL(file);
  }
  function removeMedia(mediaId: string) {
    setConfig({ ...config, media: (config.media || []).filter(m => m.id !== mediaId) });
    // Also clean references in pages
    setConfig(prev => ({
      ...prev,
      pages: (prev.pages || []).map(p => ({
        ...p,
        sections: p.sections.map(s => {
          if (s.type === "image" && s.imageId === mediaId) return { ...s, imageId: "" };
          if (s.type === "hero" && s.backgroundImageId === mediaId) return { ...s, backgroundImageId: undefined } as any;
          return s;
        })
      }))
    }));
  }

  // Page builder
  function addPage() {
    const id = `page_${Math.random().toString(36).slice(2, 10)}`;
    setConfig({ ...config, pages: [...(config.pages || []), { id, title: "New Page", slug: `page-${Date.now()}`, sections: [] }] });
  }
  function updatePageTitle(id: string, title: string) {
    setConfig({ ...config, pages: (config.pages || []).map(p => p.id === id ? { ...p, title } : p) });
  }
  function updatePageSlug(id: string, slug: string) {
    setConfig({ ...config, pages: (config.pages || []).map(p => p.id === id ? { ...p, slug } : p) });
  }
  function deletePage(id: string) {
    setConfig({ ...config, pages: (config.pages || []).filter(p => p.id !== id) });
  }
  function addSection(pageId: string, kind: "hero" | "richText" | "image" | "features") {
    const next = (config.pages || []).map(p => {
      if (p.id !== pageId) return p;
      if (kind === "hero") return { ...p, sections: [...p.sections, { type: "hero", heading: "Hero heading", subheading: "Subheading" }] };
      if (kind === "richText") return { ...p, sections: [...p.sections, { type: "richText", html: "<p>Write something...</p>" }] };
      if (kind === "image") return { ...p, sections: [...p.sections, { type: "image", imageId: "", alt: "" }] };
      if (kind === "features") return { ...p, sections: [...p.sections, { type: "features", items: [{ title: "One", description: "Description" }] }] };
      return p;
    });
    setConfig({ ...config, pages: next });
  }
  function updateSection(pageId: string, index: number, section: any) {
    const next = (config.pages || []).map(p => p.id === pageId ? { ...p, sections: p.sections.map((s, i) => i === index ? section : s) } : p);
    setConfig({ ...config, pages: next });
  }
  function removeSection(pageId: string, index: number) {
    const next = (config.pages || []).map(p => p.id === pageId ? { ...p, sections: p.sections.filter((_, i) => i !== index) } : p);
    setConfig({ ...config, pages: next });
  }

  // Events helpers
  function addEvent() {
    const id = `event_${Math.random().toString(36).slice(2, 10)}`;
    const next = [
      ...(config.events || []),
      { id, title: "New Event", date: new Date().toISOString().slice(0, 10), location: "", description: "", published: false },
    ];
    setConfig({ ...config, events: next });
  }
  function updateEvent(id: string, partial: Partial<{ title: string; date: string; location?: string; description?: string; published: boolean }>) {
    setConfig({
      ...config,
      events: (config.events || []).map(e => e.id === id ? { ...e, ...partial } : e),
    });
  }
  function deleteEvent(id: string) {
    setConfig({ ...config, events: (config.events || []).filter(e => e.id !== id) });
  }

  return (
    <div className="container mx-auto max-w-6xl py-10">
      <h1 className="text-2xl font-bold mb-6">Site Admin</h1>

      <Tabs defaultValue="branding" className="space-y-6">
        <TabsList>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="navigation">Navigation</TabsTrigger>
          <TabsTrigger value="announcement">Announcement</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="branding">
          <div className="space-y-8 bg-card border border-border rounded-lg p-6">
            <section>
              <h2 className="text-lg font-semibold mb-4">Branding</h2>
              <Row label="Site name">
                <Input
                  value={config.siteName}
                  onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
                />
              </Row>
              <Row label="Logo URL">
                <Input
                  value={config.logoUrl ?? ""}
                  onChange={(e) => setConfig({ ...config, logoUrl: e.target.value })}
                  placeholder="/logo.png"
                />
              </Row>
              <Separator />
              <h3 className="text-sm font-semibold">Theme</h3>
              <Row label="Primary color (HSL)">
                <Input
                  value={config.theme?.primaryHsl ?? ""}
                  onChange={(e) => setConfig({ ...config, theme: { ...(config.theme || {}), primaryHsl: e.target.value } })}
                  placeholder="221.2 83.2% 53.3%"
                />
              </Row>
              <Row label="Base font size (px)">
                <Input
                  type="number"
                  value={String(config.theme?.baseFontSizePx ?? 16)}
                  onChange={(e) => setConfig({ ...config, theme: { ...(config.theme || {}), baseFontSizePx: Number(e.target.value) } })}
                  min={10}
                  max={28}
                />
              </Row>
              <Row label="Heading scale (x)">
                <Input
                  type="number"
                  step="0.05"
                  value={String(config.theme?.headingScale ?? 1)}
                  onChange={(e) => setConfig({ ...config, theme: { ...(config.theme || {}), headingScale: Number(e.target.value) } })}
                  min={0.7}
                  max={1.6}
                />
              </Row>
            </section>
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Button variant="default" onClick={() => resetConfig()}>Reset to defaults</Button>
              <Button variant="secondary" onClick={() => exportConfig()}>Export JSON</Button>
              <label className="inline-flex items-center gap-2">
                <span className="text-sm">Import JSON</span>
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={async (e) => {
                    setImportError(null);
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      await importConfig(file);
                    } catch (err: any) {
                      setImportError(err?.message ?? "Failed to import file");
                    }
                  }}
                />
                <Button variant="outline" asChild>
                  <span>Choose file</span>
                </Button>
              </label>
              {importError && (
                <div className="text-sm text-red-500">{importError}</div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="navigation">
          <div className="space-y-6 bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold">Navigation</h2>
            <div className="space-y-4">
              {config.navLinks.map((l, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-5 gap-2">
                  <Input
                    className="md:col-span-2"
                    value={l.name}
                    onChange={(e) => {
                      const next = [...config.navLinks];
                      next[idx] = { ...l, name: e.target.value };
                      setConfig({ ...config, navLinks: next });
                    }}
                    placeholder="Label"
                  />
                  <Input
                    className="md:col-span-3"
                    value={l.href}
                    onChange={(e) => {
                      const next = [...config.navLinks];
                      next[idx] = { ...l, href: e.target.value };
                      setConfig({ ...config, navLinks: next });
                    }}
                    placeholder="/path"
                  />
                </div>
              ))}
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setConfig({ ...config, navLinks: [...config.navLinks, { name: "New", href: "/new" }] })}
                >
                  Add Link
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setConfig({ ...config, navLinks: config.navLinks.slice(0, -1) })}
                  disabled={config.navLinks.length === 0}
                >
                  Remove Last
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="announcement">
          <div className="space-y-6 bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold">Announcement Bar</h2>
            <div className="flex items-center gap-3 mb-3">
              <Switch
                id="announce"
                checked={config.announcement.enabled}
                onCheckedChange={(v) => setConfig({ ...config, announcement: { ...config.announcement, enabled: v } })}
              />
              <Label htmlFor="announce">Enable announcement bar</Label>
            </div>
            <Input
              value={config.announcement.message}
              onChange={(e) => setConfig({ ...config, announcement: { ...config.announcement, message: e.target.value } })}
              placeholder="We have launched new services!"
            />
          </div>
        </TabsContent>

        <TabsContent value="events">
          <RequirePermission perm="publishContent">
            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Events</h2>
                <Button onClick={addEvent}>Add Event</Button>
              </div>
              <div className="space-y-4">
                {(config.events || []).map((ev) => (
                  <div key={ev.id} className="border border-border rounded-lg p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Title</Label>
                        <Input value={ev.title} onChange={(e) => updateEvent(ev.id, { title: e.target.value })} />
                      </div>
                      <div>
                        <Label>Date</Label>
                        <Input type="date" value={ev.date} onChange={(e) => updateEvent(ev.id, { date: e.target.value })} />
                      </div>
                      <div>
                        <Label>Location</Label>
                        <Input value={ev.location || ""} onChange={(e) => updateEvent(ev.id, { location: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea rows={4} value={ev.description || ""} onChange={(e) => updateEvent(ev.id, { description: e.target.value })} />
                    </div>
                    <div className="flex items-center gap-3">
                      <Switch id={`pub_${ev.id}`} checked={ev.published} onCheckedChange={(v) => updateEvent(ev.id, { published: v })} />
                      <Label htmlFor={`pub_${ev.id}`}>Published</Label>
                    </div>
                    <div>
                      <Button variant="destructive" onClick={() => deleteEvent(ev.id)}>Delete</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RequirePermission>
        </TabsContent>

        <TabsContent value="pages">
          <RequirePermission perm="editContent">
            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
                              <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Pages</h2>
                  <Button onClick={addPage}>Add Page</Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  Tip: To override built-in pages, set the slug to one of: home, about, services, portfolio, blog, innovation, contact.
                </div>
              <div className="space-y-6">
                {(config.pages || []).map((p) => (
                  <div key={p.id} className="border border-border rounded-lg p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Title</Label>
                        <Input value={p.title} onChange={(e) => updatePageTitle(p.id, e.target.value)} />
                      </div>
                      <div>
                        <Label>Slug</Label>
                        <Input value={p.slug} onChange={(e) => updatePageSlug(p.id, e.target.value)} />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => addSection(p.id, "hero")}>Add Hero</Button>
                      <Button variant="secondary" onClick={() => addSection(p.id, "richText")}>Add Rich Text</Button>
                      <Button variant="secondary" onClick={() => addSection(p.id, "image")}>Add Image</Button>
                      <Button variant="secondary" onClick={() => addSection(p.id, "features")}>Add Features</Button>
                      <Button variant="destructive" onClick={() => deletePage(p.id)}>Delete Page</Button>
                    </div>
                    <div className="space-y-4">
                      {p.sections.map((s, idx) => (
                        <div key={idx} className="border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="text-sm uppercase tracking-wide text-muted-foreground">{s.type}</div>
                            <Button variant="outline" onClick={() => removeSection(p.id, idx)}>Remove</Button>
                          </div>
                          {s.type === "hero" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label>Heading</Label>
                                <Input value={s.heading} onChange={(e) => updateSection(p.id, idx, { ...s, heading: e.target.value })} />
                              </div>
                              <div>
                                <Label>Subheading</Label>
                                <Input value={s.subheading || ""} onChange={(e) => updateSection(p.id, idx, { ...s, subheading: e.target.value })} />
                              </div>
                              <div className="md:col-span-2">
                                <Label>Background Image</Label>
                                <select
                                  className="w-full border border-border rounded-md p-2 bg-transparent"
                                  value={s.backgroundImageId || ""}
                                  onChange={(e) => updateSection(p.id, idx, { ...s, backgroundImageId: e.target.value })}
                                >
                                  <option value="">None</option>
                                  {(config.media || []).map(m => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          )}
                          {s.type === "richText" && (
                            <div>
                              <Label>HTML</Label>
                              <Textarea rows={6} value={s.html} onChange={(e) => updateSection(p.id, idx, { ...s, html: e.target.value })} />
                            </div>
                          )}
                          {s.type === "image" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label>Image</Label>
                                <select
                                  className="w-full border border-border rounded-md p-2 bg-transparent"
                                  value={s.imageId}
                                  onChange={(e) => updateSection(p.id, idx, { ...s, imageId: e.target.value })}
                                >
                                  <option value="">Select image</option>
                                  {(config.media || []).map(m => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <Label>Alt</Label>
                                <Input value={s.alt || ""} onChange={(e) => updateSection(p.id, idx, { ...s, alt: e.target.value })} />
                              </div>
                            </div>
                          )}
                          {s.type === "features" && (
                            <div className="space-y-3">
                              {s.items.map((it, i) => (
                                <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                                  <div>
                                    <Label>Title</Label>
                                    <Input value={it.title} onChange={(e) => {
                                      const items = s.items.slice();
                                      items[i] = { ...it, title: e.target.value };
                                      updateSection(p.id, idx, { ...s, items });
                                    }} />
                                  </div>
                                  <div>
                                    <Label>Description</Label>
                                    <Input value={it.description} onChange={(e) => {
                                      const items = s.items.slice();
                                      items[i] = { ...it, description: e.target.value };
                                      updateSection(p.id, idx, { ...s, items });
                                    }} />
                                  </div>
                                  <div className="md:col-span-2">
                                    <Button variant="outline" size="sm" onClick={() => {
                                      const items = s.items.filter((_, j) => j !== i);
                                      updateSection(p.id, idx, { ...s, items });
                                    }}>Remove Feature</Button>
                                  </div>
                                </div>
                              ))}
                              <Button
                                variant="secondary"
                                onClick={() => updateSection(p.id, idx, { ...s, items: [...s.items, { title: "New", description: "Description" }] })}
                              >Add Feature</Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RequirePermission>
        </TabsContent>

        <TabsContent value="media">
          <RequirePermission perm="manageMedia">
            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Media Library</h2>
                <label className="inline-flex items-center gap-2">
                  <input type="file" className="hidden" onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) addMedia(f);
                  }} />
                  <Button variant="secondary" asChild>
                    <span>Upload</span>
                  </Button>
                </label>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {(config.media || []).map((m) => (
                  <div key={m.id} className="border border-border rounded-lg overflow-hidden">
                    {m.dataUrl || m.url ? (
                      <img src={m.dataUrl || m.url} className="w-full h-24 object-cover" />
                    ) : (
                      <div className="w-full h-24 bg-muted" />
                    )}
                    <div className="p-2 text-xs text-center truncate" title={m.name}>{m.name}</div>
                    <div className="p-2 flex justify-center">
                      <Button variant="destructive" size="sm" onClick={() => removeMedia(m.id)}>Delete</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RequirePermission>
        </TabsContent>

        <TabsContent value="users">
          <RequirePermission perm="manageUsers">
            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold">Users</h2>
              <div className="space-y-4">
                {users.map((u) => (
                  <div key={u.id} className="border border-border rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label>Name</Label>
                        <Input value={u.name} onChange={(e) => updateUser({ ...u, name: e.target.value })} />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input value={u.email} onChange={(e) => updateUser({ ...u, email: e.target.value })} />
                      </div>
                      <div>
                        <Label>Password</Label>
                        <Input type="password" value={u.password} onChange={(e) => updateUser({ ...u, password: e.target.value })} />
                      </div>
                      <div className="md:col-span-3">
                        <Label>Roles</Label>
                        <select
                          multiple
                          className="w-full border border-border rounded-md p-2 bg-transparent"
                          value={u.roleIds}
                          onChange={(e) => {
                            const opts = Array.from(e.target.selectedOptions).map(o => o.value);
                            assignRoles(u.id, opts);
                          }}
                        >
                          {roles.map(r => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="border border-border rounded-lg p-4 space-y-3">
                  <div className="text-sm font-semibold">Invite new user</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                      <Label>Name</Label>
                      <Input value={inviteName} onChange={(e) => setInviteName(e.target.value)} />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
                    </div>
                    <div className="md:col-span-3">
                      <Label>Assign Roles</Label>
                      <select
                        multiple
                        className="w-full border border-border rounded-md p-2 bg-transparent"
                        value={inviteRoleIds}
                        onChange={(e) => setInviteRoleIds(Array.from(e.target.selectedOptions).map(o => o.value))}
                      >
                        {roles.map(r => (
                          <option key={r.id} value={r.id}>{r.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-3 flex gap-2">
                      <Button
                        onClick={() => {
                          const { token } = createInvite(inviteName, inviteEmail, inviteRoleIds);
                          const url = `${window.location.origin}/login?token=${token}&redirect=/admin`;
                          setInviteLink(url);
                        }}
                      >
                        Generate Invite Link
                      </Button>
                      {inviteLink && (
                        <Input readOnly value={inviteLink} onFocus={(e) => e.currentTarget.select()} />
                      )}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => createUser({ name: "New User", email: `user${Date.now()}@example.com`, password: "password", roleIds: [] })}
                >
                  Quick Add User (local only)
                </Button>
              </div>
            </div>
          </RequirePermission>
        </TabsContent>

        <TabsContent value="roles">
          <RequirePermission perm="manageRoles">
            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold">Roles</h2>
              <div className="space-y-4">
                {roles.map((r) => (
                  <div key={r.id} className="border border-border rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label>Name</Label>
                        <Input value={r.name} onChange={(e) => updateRole({ ...r, name: e.target.value })} />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Permissions</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 text-sm">
                          {["manageUsers","manageRoles","editContent","publishContent","manageSettings","manageMedia"].map((p) => (
                            <label key={p} className="inline-flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={r.permissions.includes(p as any)}
                                onChange={(e) => {
                                  const perms = new Set(r.permissions);
                                  if (e.target.checked) (perms as Set<any>).add(p as any); else (perms as Set<any>).delete(p as any);
                                  updateRole({ ...r, permissions: Array.from(perms) as any });
                                }}
                              />
                              <span>{p}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                    {!r.system && (
                      <div className="mt-4">
                        <Button variant="destructive" onClick={() => deleteRole(r.id)}>Delete</Button>
                      </div>
                    )}
                  </div>
                ))}
                <Button onClick={() => createRole("New Role", [])}>Add Role</Button>
              </div>
            </div>
          </RequirePermission>
        </TabsContent>
      </Tabs>
    </div>
  );
}