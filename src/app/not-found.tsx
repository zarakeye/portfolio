import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-3xl font-bold">Page introuvable</h1>
      <p className="mt-4 text-muted">Cette adresse ne correspond à aucune page du site.</p>
      <Link href="/" className="mt-8 inline-block font-medium text-accent underline underline-offset-4">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
