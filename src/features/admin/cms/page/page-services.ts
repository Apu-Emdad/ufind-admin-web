import { Page } from 'src/shared/models/page.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class PageService extends BaseService<Page> {
  constructor() {
    super(ResourceURLList.cms.page);
  }
}

export const AdminPageService = new PageService();
