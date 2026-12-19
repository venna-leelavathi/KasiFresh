import React from 'react';
import CategoriesScreen from './categories';

export default function LeafyVegetablesScreen(props: any) {
  return <CategoriesScreen {...props} initialCategoryId="2" />;
}
