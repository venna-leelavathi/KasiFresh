import React from 'react';
import CategoriesScreen from './categories';

export default function FreshVegetablesScreen(props: any) {
  return <CategoriesScreen {...props} initialCategoryId="1" />;
}
