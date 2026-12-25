import { contact } from "@/lib/i18n";

type F = {
  title: string; lead: string; product: string; products: string[]; qty: string; deadline: string;
  details: string; detailsHint: string; file: string; fileHint: string; name: string; company: string;
  phone: string; email: string; contactVia: string; send: string; note: string;
};

// Static form: the sending endpoint is connected once the sales email / WhatsApp are confirmed.
export default function OrderForm({ f, defaultProduct = 0, id = "order" }: { f: F; defaultProduct?: number; id?: string }) {
  return (
    <form id={id} className="order-form card-form" action="#" aria-label={f.title}>
      <h2 className="h2">{f.title}</h2>
      <p className="muted">{f.lead}</p>
      <div className="fields two">
        <label>{f.product}
          <select name="product" defaultValue={f.products[defaultProduct]}>
            {f.products.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label>{f.qty}<input type="number" name="qty" min={1} inputMode="numeric" placeholder="500" /></label>
        <label>{f.deadline}<input type="date" name="deadline" /></label>
        <label>{f.contactVia}
          <select name="via"><option>WhatsApp</option><option>Email</option><option>Viber</option><option>Telegram</option></select>
        </label>
      </div>
      <label className="block">{f.details}<textarea name="details" rows={4} placeholder={f.detailsHint} /></label>
      <label className="drop">
        <strong>{f.file}</strong><span className="muted">{f.fileHint}</span>
        <input type="file" name="file" accept=".pdf,.ai,.eps,.jpg,.jpeg,.png,.zip" multiple />
      </label>
      <div className="fields two">
        <label>{f.name}<input type="text" name="name" autoComplete="name" required /></label>
        <label>{f.company}<input type="text" name="company" autoComplete="organization" /></label>
        <label>{f.phone}<input type="tel" name="phone" autoComplete="tel" required /></label>
        <label>{f.email}<input type="email" name="email" autoComplete="email" /></label>
      </div>
      <div className="btns">
        <button type="submit" className="btn red">{f.send}</button>
        <a href={contact.whatsapp} className="btn green">WhatsApp</a>
      </div>
      <p className="note">{f.note}</p>
    </form>
  );
}
