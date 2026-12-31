import { CATEGORY_DESCRIPTIONS } from '@/lib/categories';
import { Category } from '@/types/article';

interface CategoryHeaderProps {
  category: Category;
}

const CATEGORY_SUBTITLES: Record<Category, string> = {
  ai: CATEGORY_DESCRIPTIONS.ai,
  society: '社会心理、沟通与人际关系',
  science: '逻辑、数学与思维方法',
  health: '身心状态、精力与长期节奏',
  essays: CATEGORY_DESCRIPTIONS.essays,
  products: CATEGORY_DESCRIPTIONS.products,
};

export function CategoryHeader({ category }: CategoryHeaderProps) {
  return (
    <div className="section-header">
      <h1 className="section-subtitle">{CATEGORY_SUBTITLES[category]}</h1>
    </div>
  );
}
