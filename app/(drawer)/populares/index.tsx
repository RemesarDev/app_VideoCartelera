import GeneralSectionDrawer from '@/presentation/components/section/GeneralSectionDrawer';
import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';


const Index = () => {
  const { popularQuery } = useMovies();
  return (
    <GeneralSectionDrawer title="Populares" movies={popularQuery.data ?? []} />
  );
};

export default Index;