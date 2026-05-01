export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert'; // This 'Union' limits the options!
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

// Each link must have a 'label' for the screen reader and a 'path' to go to.
export interface NavItem {
  label: string;
  path: string;
}
