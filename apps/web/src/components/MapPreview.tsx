export function MapPreview({ lat, lng }: { lat: number; lng: number }) {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const url = token
    ? `https://api.mapbox.com/styles/v1/mapbox/light-v11/static/pin-s+1c2230(${lng},${lat})/${lng},${lat},12/600x300?access_token=${token}`
    : null;

  return (
    <div className="glass-panel rounded-3xl p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Location preview</p>
      {url ? (
        <img src={url} alt="Map preview" className="mt-3 w-full rounded-2xl" />
      ) : (
        <div className="mt-3 flex h-52 items-center justify-center rounded-2xl border border-dashed border-[var(--ink-500)]/40 text-sm text-[var(--ink-500)]">
          Map preview needs a Mapbox token
        </div>
      )}
      <p className="mt-3 text-sm text-[var(--ink-500)]">Lat {lat}, Lng {lng}</p>
    </div>
  );
}
