export default function Map() {
  return (
    <div className="w-full h-[350px] rounded-2xl overflow-hidden border">
      <iframe
        title="map"
        src="https://maps.google.com/maps?q=Eiffel%20Tower&t=&z=14&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
