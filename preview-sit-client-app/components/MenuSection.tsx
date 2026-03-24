import { restaurantData as data } from "@/data/restaurant";

export default function MenuSection() {
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-semibold">La carte</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-10">
        {data.menu.map((group: any, idx: number) => (
          <div key={idx}>
            <h3 className="text-xl font-semibold border-b pb-2">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-4">
              {group.items.map((it: any, i: number) => (
                <li key={i} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{it.name}</p>
                    <p className="text-sm text-neutral-600">{it.desc}</p>
                  </div>
                  <span className="shrink-0 font-semibold">
                    {it.price.toFixed(2)}€
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
