import { siteContent } from '@/content/site';

export function BrandMark() {
  return (
    <svg className="brand-logo" width="280" height="22" viewBox="250 155 1090 88" aria-hidden="true">
      <image href={siteContent.contactImage} width="1587" height="1827" />
    </svg>
  );
}
