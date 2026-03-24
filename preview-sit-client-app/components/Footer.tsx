import { restaurantData as data } from "@/data/restaurant";

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="font-semibold">{data.name}</p>
          <p className="mt-2">{data.address}</p>
          <p className="mt-1">
            <a className="hover:underline" href={`tel:${data.phone}`}>
              {data.phone}
            </a>
          </p>
        </div>
        <div>
          <p className="font-semibold">Horaires</p>
          <ul className="mt-2 space-y-1">
            {data.hours.map((h, i) => (
              <li key={i} className="flex justify-between max-w-xs">
                <span>{h.day}</span>
                <span>
                  {h.open} – {h.close}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Suivez-nous</p>
          <div className="mt-2 flex gap-3">
            <a
              className="hover:underline"
              href={data.socials.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="hover:underline"
              href={data.socials.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-neutral-500 pb-8">
        © {new Date().getFullYear()} {data.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
