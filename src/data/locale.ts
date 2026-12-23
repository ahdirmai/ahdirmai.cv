import { site } from './site';

export type Locale = 'en' | 'id';

export function localePath(locale: Locale, path = '/') {
  return locale === 'id' ? '/id' + path : path;
}

export function localeUrls(path = '/') {
  const suffix = process.env.GITHUB_PAGES === '1' && !path.endsWith('/') ? '/' : '';
  const en = site.url + localePath('en', path) + suffix;
  const id = site.url + localePath('id', path) + suffix;
  return { en, id, 'x-default': en };
}

export function alternatives(locale: Locale, path = '/') {
  const languages = localeUrls(path);
  return { canonical: languages[locale], languages };
}
