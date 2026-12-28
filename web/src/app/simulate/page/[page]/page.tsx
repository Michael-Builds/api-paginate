import { redirect } from 'next/navigation';

type Props = {
  params: Promise<{ page: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function SimulatePageRedirect({ params, searchParams }: Props) {
  const { page } = await params;
  const q = await searchParams;
  const sp = new URLSearchParams();
  Object.entries(q).forEach(([k, v]) => {
    if (v != null) sp.set(k, Array.isArray(v) ? v[0] : v);
  });
  sp.set('page', page);
  redirect(`/simulate?${sp.toString()}`);
}
