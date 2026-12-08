'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LinkProvider} from '@astryxdesign/core/Link';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {TransitionProvider} from '@/components/transition';
import {ClickRipple} from '@/components/click-ripple';

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <Theme theme={neutralTheme} mode="light">
      <LinkProvider component={Link}>
        <TransitionProvider>
          {children}
          <ClickRipple />
        </TransitionProvider>
      </LinkProvider>
    </Theme>
  );
}
