import { fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { SiteHeader } from '#/components/SiteHeader';
import { ALL_PROJECTS } from '#/data/projects';
import { SECTIONS } from '#/data/sections';
import Home from './page';

function renderPage() {
  return render(
    <>
      <SiteHeader />
      <main>
        <Home />
      </main>
    </>,
  );
}

describe("page d'accueil", () => {
  it("ne présente aucune violation d'accessibilité détectable par axe", async () => {
    const { container } = renderPage();
    // Le contraste dépend du CSS calculé, absent de jsdom : il est vérifié à part (couleurs du thème).
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations.map((violation) => `${violation.id} : ${violation.help}`)).toEqual([]);
  });

  it('a un seul titre de niveau 1, et une section titrée par entrée du menu', () => {
    renderPage();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const menu = screen.getByRole('navigation', { name: 'Sections de la page' });
    for (const section of SECTIONS) {
      expect(within(menu).getByRole('link', { name: section.title }).getAttribute('href')).toBe(`#${section.id}`);
      expect(screen.getByRole('region', { name: section.title }).id).toBe(section.id);
    }
  });

  it('présente chaque projet, avec au moins un lien vers sa démo et un vers son code', () => {
    renderPage();
    for (const project of ALL_PROJECTS) {
      const card = screen.getByRole('article', { name: project.name });
      const links = within(card).getAllByRole('link');
      expect(
        links.some((link) => link.getAttribute('href') === project.links.find((l) => l.kind === 'demo')?.href),
      ).toBe(true);
      expect(project.links.some((link) => link.kind === 'code')).toBe(true);
    }
  });

  it("n'affiche aucun identifiant de démo resté à remplir", () => {
    const values = ALL_PROJECTS.flatMap((project) => project.demoCredentials ?? []).map(
      (credential) => credential.value,
    );
    expect(values.filter((value) => value === '' || value.startsWith('__'))).toEqual([]);
  });
});

describe('bouton de thème', () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
    localStorage.clear();
  });

  it('passe du thème sombre (par défaut) au clair et retour, et retient le choix', async () => {
    const { ThemeToggle } = await import('#/components/ThemeToggle');
    const { THEME_STORAGE_KEY } = await import('#/components/theme');
    render(<ThemeToggle />);
    const toLight = screen.getByRole('button', { name: 'Passer au thème clair' });
    fireEvent.click(toLight);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    fireEvent.click(await screen.findByRole('button', { name: 'Passer au thème sombre' }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
