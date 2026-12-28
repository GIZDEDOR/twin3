// app/about/page.tsx
import { SliceZone } from '@prismicio/react';
import { createClient } from '@/prismicio';
import { components } from '@/slices';
import MainReval2 from '@/components/MainReval2';
import StatsGrid2 from '@/components/StatsGrid2';
import Keisinfo from '@/components/Keisinfo';
import Footer2 from '@/components/Footer2';
import type { AboutDocument } from '@/prismicio-types';

// если нужен ISR — раз в минуту
export const revalidate = 60;

const SHOW_TEAM = false;

export default async function AboutPage() {
  const client = createClient();
  const page = await client.getSingle<AboutDocument>('about');

  return (
    <>
      <MainReval2 />
      <StatsGrid2 />

      <SliceZone
        slices={SHOW_TEAM ? page.data.slices : page.data.slices.filter(slice => slice.slice_type !== 'team_slice')}
        components={components}
      />

      <Keisinfo />
      <Footer2 />
    </>
  );
}
