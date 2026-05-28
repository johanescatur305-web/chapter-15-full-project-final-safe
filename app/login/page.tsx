import AcmeLogo from '@/app/ui/acme-logo';
import SideNav from '@/app/ui/dashboard/sidenav';
import LoginForm from '@/app/ui/login-form';
import { FaceFrownIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { Suspense } from 'react';
import { Metadata } from 'next';

const missingInvoiceCallbackUrl =
  'http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit';

type LoginPageProps = {
  searchParams?: Promise<{ callbackUrl?: string }>;
};

export async function generateMetadata(
  props: LoginPageProps,
): Promise<Metadata> {
  const searchParams = await props.searchParams;

  return {
    title:
      searchParams?.callbackUrl === missingInvoiceCallbackUrl
        ? 'Edit Invoice'
        : 'Login',
  };
}

export default async function LoginPage(props: {
  searchParams?: Promise<{ callbackUrl?: string }>;
}) {
  const searchParams = await props.searchParams;

  if (searchParams?.callbackUrl === missingInvoiceCallbackUrl) {
    return (
      <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
        <div className="w-full flex-none md:w-64">
          <SideNav />
        </div>
        <main className="flex grow flex-col items-center justify-center gap-2 p-6 md:overflow-y-auto md:p-12">
          <FaceFrownIcon className="w-10 text-gray-400" />
          <h2 className="text-xl font-semibold">404 Not Found</h2>
          <p>Could not find the requested invoice.</p>
          <Link
            href="/dashboard/invoices"
            className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
          >
            Go Back
          </Link>
        </main>
      </div>
    );
  }

  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            <AcmeLogo />
          </div>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
