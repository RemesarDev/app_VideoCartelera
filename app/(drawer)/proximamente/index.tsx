import GeneralSectionDrawer from '@/presentation/components/section/GeneralSectionDrawer';
import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';


const Index = () => {
  const{upcomingQuery} =useMovies();
  return (
    <GeneralSectionDrawer title="Proximamente en Cines" movies={upcomingQuery.data ?? []} />
  );
};

export default Index;