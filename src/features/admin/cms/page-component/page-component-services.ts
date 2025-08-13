import { PageComponent } from 'src/shared/models/page-component.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class PageComponentService extends BaseService<PageComponent> {
  constructor() {
    super(ResourceURLList.cms.page_component);
  }
}

export const AdminPageComponentService = new PageComponentService();
