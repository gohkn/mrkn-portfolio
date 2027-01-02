import { filterPaletteItems, PALETTE_ITEMS, resolveCliCommand } from './command-palette.catalog';

describe('command-palette.catalog', () => {
  it('should filter palette items by label, hint, group, and keywords', () => {
    expect(filterPaletteItems('').length).toBe(PALETTE_ITEMS.length);
    expect(filterPaletteItems('Control-M')[0]?.route).toContain('trading-floor-platform');
    expect(filterPaletteItems('ZzzUnknown').length).toBe(0);
  });

  it('should resolve pure Mini-CLI commands cleanly', () => {
    expect(resolveCliCommand('whoami').lines?.[0]).toContain('Khai Ning');
    expect(resolveCliCommand('stack').lines?.[0]).toContain('Angular 22');
    expect(resolveCliCommand('projects').lines?.length).toBeGreaterThan(0);
    expect(resolveCliCommand('notes').lines?.length).toBeGreaterThan(0);
    expect(resolveCliCommand('certs').lines?.length).toBeGreaterThan(0);
    expect(resolveCliCommand('email').copyEmail).toBeTrue();
    expect(resolveCliCommand('theme').toggleTheme).toBeTrue();
    expect(resolveCliCommand('cv').navigate).toBe('/resume');
    expect(resolveCliCommand('contact').navigate).toBe('/contact');
    expect(resolveCliCommand('clear').clear).toBeTrue();
    expect(resolveCliCommand('').lines?.[0]).toContain('Available commands');
    expect(resolveCliCommand('invalid').lines?.[0]).toContain('Unknown command');
  });
});
