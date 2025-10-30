import GeneralSectionDrawer from '@/presentation/components/section/GeneralSectionDrawer';
import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';


const Index = () => {
  const{topRatedQuery} =useMovies();
  return (
    <GeneralSectionDrawer title="Mejores Calificadas" movies={topRatedQuery.data ?? []} />
  );
};

export default Index;