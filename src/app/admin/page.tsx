import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { photoManagerEnabled } from "@/lib/launch";
import { defaultPhotoSrc, getUploadedPhotos, photoAlt, photoKeys } from "@/lib/images";
import { LoginForm, PhotoManager, type Slot } from "./PhotoManager";

/** Which pages each photo appears on (shown in the photo manager). */
const usedOn: Record<string, string> = {
  livingRoom: "Home, Services",
  livingSofa: "Projects, Services",
  loungeInterior: "Services",
  modernLiving: "Projects, Services",
  openPlanLiving: "Projects",
  woodenDoor: "Home, About, Services",
  glassPartition: "Home, Services",
  glassCorridor: "Projects, Services",
  glassAtrium: "Projects, Services",
  workshopSaw: "About, Services",
  carpenterBench: "Home, About, Services",
  timberSlats: "Home, Services",
  woodTiles: "Services",
  woodCarving: "Services",
  officeOpen: "Projects, Services",
  officeWarm: "Contact, Projects, Services",
  kitchenGrey: "Services",
  kitchenWhite: "Services",
  kitchenIsland: "About, Services",
  receptionLobby: "About, Projects, Services",
  receptionMarble: "Projects, Services",
  ceilingCoffered: "Projects, Services",
  ceilingOrnate: "Projects, Services",
  curtainsBeige: "Services",
  curtainsSheer: "Services",
  floorParquet: "Services",
  floorPlanks: "Services",
  staircase: "Services",
  networkCabling: "Services",
  serverRoom: "Services",
  pergola: "Projects, Services",
  steelFrame: "Services",
  siteWorks: "Services",
  servicesBackground: "Services (plants strip at the bottom of “Our Services”)",
};

export default function AdminPage() {
  if (!photoManagerEnabled) notFound();
  return (
    <Suspense fallback={<p className="p-8 text-center">Loading…</p>}>
      <AdminContent />
    </Suspense>
  );
}

async function AdminContent() {
  await connection(); // always check login and settings per request
  if (!adminConfigured()) {
    return (
      <Notice title="Photo manager is not set up">
        Add an <code>ADMIN_PASSWORD</code> environment variable in Vercel (Project → Settings → Environment Variables) and redeploy.
      </Notice>
    );
  }
  if (!(await isAdmin())) return <LoginForm />;
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return (
      <Notice title="Photo storage is not connected">
        In Vercel, open the project → Storage → Create → Blob, connect it to this project, then redeploy.
      </Notice>
    );
  }

  const uploaded = await getUploadedPhotos();
  const slots: Slot[] = photoKeys.map((key) => ({
    key,
    label: photoAlt(key, "en") || "Our Services background",
    usedOn: usedOn[key] ?? "",
    src: uploaded[key] ?? defaultPhotoSrc(key),
    custom: Boolean(uploaded[key]),
  }));
  return <PhotoManager slots={slots} />;
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-md px-5 py-20">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-3 leading-relaxed text-[#5b6661]">{children}</p>
    </main>
  );
}
