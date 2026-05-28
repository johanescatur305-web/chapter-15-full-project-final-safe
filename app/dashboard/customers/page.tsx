import { lusitana } from '@/app/ui/fonts';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers Page',
};

export default function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} text-xl md:text-2xl`}>
        Customers Page
      </h1>
    </main>
  );
}
