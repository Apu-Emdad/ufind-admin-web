import axios from 'axios';
import { ResourceURLList } from 'src/utils/resource-url-list';

import { HouseholdInfos } from './data';

class Reports2Service {
  private _resourceURL;
  private monthly_expenses = [
    { key: '1', description: 'food_and_bevrages' },
    { key: '2', description: 'water' },
    { key: '3', description: 'clothing' },
    { key: '4', description: 'health_medical_care' },
    { key: '5', description: 'house_rent_lease' },
    { key: '6', description: 'personal_needs' },
    { key: '7', description: 'transport_cost' },
    { key: '8', description: 'electricity' },
    { key: '9', description: 'fuel_gas' },
    { key: '10', description: 'telephone' },
    { key: '11', description: 'education' },
    { key: '12', description: 'sports_entertainment_religious_activities' },
    { key: '13', description: 'sanitary_items' },
    { key: '14', description: 'loan_lease_pawn' },
    { key: '15', description: 'other' },
  ];

  private monthly_income = [
    { key: '1', description: 'daily_wages' },
    { key: '2', description: 'salaray_or_wages' },
    { key: '3', description: 'from_economic_activities' },
    { key: '4', description: 'agricultural_activities' },
    { key: '5', description: 'house_land_rent_out' },
    { key: '6', description: 'pension' },
    { key: '7', description: 'dividends_bank_interests' },
    { key: '8', description: 'foreign_funds' },
    { key: '9', description: 'money_orders' },
    { key: '10', description: 'other_income' },
  ];

  constructor() {
    this._resourceURL = 'https://ufind-api.scibd.info/api/v1/wbb/household-info/';
  }

  async get({ start_date, end_date, search }: any = {}) {
    try {
      const queryParams = [];

      if (start_date && end_date) {
        queryParams.push(`start_date=${start_date}`, `end_date=${end_date}`);
      }
      if (search) {
        queryParams.push(`search=${search}`);
      }

      // Always include size parameter to fetch per page records
      queryParams.push(`size=10000`);

      const apiPath = queryParams.length ? `fetch?${queryParams.join('&')}` : 'fetch';

      const response = await axios.create({ baseURL: this._resourceURL }).get(apiPath);
      return response.data.data;
    } catch (error) {
      console.error('API fetch error:', error);
      throw error;
    }
  }

  async getById(member_nic?: any, contact_number?: any) {
    const response = await axios.create({ baseURL: this._resourceURL }).get('fetch-one', {
      params: { member_nic, contact_number },
    });

    const jsondata = response.data?.data?.json;
    jsondata.income_group?.map((incomeGroup: any) => {
      incomeGroup.income_type =
        this.monthly_income.find((item) => item.key === incomeGroup.income_type)?.description || '';
      return incomeGroup;
    });
    jsondata.expense_group?.map((expenseGroup: any) => {
      expenseGroup.expenses_types =
        this.monthly_expenses.find((item) => item.key === expenseGroup.expenses_types)?.description || '';
      return expenseGroup;
    });

    return jsondata;
  }
}

export { Reports2Service };
