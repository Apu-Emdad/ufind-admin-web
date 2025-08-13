interface IUserApplyService {
  get(merchant_user: number, lang: string): any;
  getByHHHead(merchant_user: number, lang: string): any;
  findByHHMerchant(hh_number: string, merchant_user: number, lang: string): any;
  findOne(id: any, lang: string): any;
  create(data: any): any;
  update(payload: any, id: number): any;
  image(id: string): any;
}
