import { IconHome } from '@/components/icons';
import { Pathname } from '@/types/enums/pathname';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import * as S from './breadcrumb.style';

export const Breadcrumb = () => {
  const pathname = usePathname();
  const paths = useMemo(() => {
    const pages: { [key in Pathname]: string[] } = {
      [Pathname.Home]: [],
      [Pathname.Split]: ['Projeção', 'Split'],
      [Pathname.Kids]: ['Projeção', 'Kids'],
      [Pathname.PrayerNames]: ['Projeção', 'Prayer Names'],
      [Pathname.StreamMessage]: ['Live', 'Stream Message'],
      [Pathname.SplitVideo]: ['Projeção', 'Split Video'],
    };
    return pages[pathname as Pathname] ?? pages[Pathname.Home];
  }, [pathname]);

  return paths.length ? (
    <S.BreadcrumbRow>
      <S.BreadcrumbItem {...{ as: Link, href: Pathname.Home }}>
        <IconHome />
        <div>Home</div>
      </S.BreadcrumbItem>
      {paths.map((item, i) =>
        paths.length === i + 1 ? (
          <S.BreadcrumbItemLast key={i}>{item}</S.BreadcrumbItemLast>
        ) : (
          <S.BreadcrumbItem key={i}>{item}</S.BreadcrumbItem>
        )
      )}
    </S.BreadcrumbRow>
  ) : null;
};
