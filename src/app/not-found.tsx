import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap empty" style={{ padding: "120px 20px" }}>
      <b>Sayfa bulunamadı</b>
      Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.<br /><br />
      <Link href="/koleksiyon" className="btn btn-dark">Koleksiyona Dön</Link>
    </div>
  );
}
