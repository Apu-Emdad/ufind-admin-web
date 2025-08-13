import { Category } from 'src/shared/models/category.model';
import BaseService from 'src/shared/services/base-service';
import { ResourceURLList } from 'src/utils/resource-url-list';

class CategoryService extends BaseService<Category> {
  constructor() {
    super(ResourceURLList.cms.category);
  }
}

export const AdminCategoryService = new CategoryService();
