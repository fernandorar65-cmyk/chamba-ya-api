import { optionalInt, optionalText, requiredId, requiredText } from '../../shared/constraints.js';

export interface CreateCategoryProps {
  id: string;
  name: string;
  icon?: string | null;
  isActive?: boolean;
  displayOrder?: number | null;
}

export class Category {
  private constructor(
    readonly id: string,
    readonly name: string,
    readonly icon: string | null,
    readonly isActive: boolean,
    readonly displayOrder: number | null,
  ) {}

  static create(props: CreateCategoryProps): Category {
    return new Category(
      requiredId(props.id, 'id'),
      requiredText(props.name, 'name', 100),
      optionalText(props.icon, 'icon', 100),
      props.isActive ?? true,
      optionalInt(props.displayOrder, 'displayOrder'),
    );
  }
}
