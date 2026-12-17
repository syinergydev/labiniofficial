import { PageHero, ContactChannels, ContactDetails, SocialList } from '../components/Sections';
import { BRAND, SHOPEE } from '../data/site';
import { Mail, ShoppingBag } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <PageHero crumb="Kontak" title="Hubungi Tim LABINI" intro="Tanyakan produk, pemesanan, atau informasi distribusi. Pilih kontak yang paling dekat dengan Anda." />
      <section className="section-y">
        <div className="container-x space-y-14">
          <div>
            <h2 data-split className="h-section">Kontak</h2>
            <div className="mt-8"><ContactChannels /></div>
            <div data-reveal className="mt-5 flex flex-wrap gap-3">
              <a className="btn btn-ghost" href={`mailto:${BRAND.email}`}><Mail size={18} /> {BRAND.email}</a>
              <a className="btn btn-primary" href={SHOPEE} target="_blank" rel="noopener noreferrer"><ShoppingBag size={18} /> Belanja di Shopee</a>
            </div>
          </div>
          <div>
            <h2 data-split className="h-section">Lokasi dan distribusi</h2>
            <div className="mt-8"><ContactDetails /></div>
          </div>
          <div>
            <h2 data-split className="h-card">Media sosial</h2>
            <div data-reveal className="mt-5"><SocialList /></div>
          </div>
        </div>
      </section>
    </>
  );
}
