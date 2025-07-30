export interface ReservationModel {
  id?: number;
  fixture?:string;
  user_id?:number;
  user_name?:string;
  created_at?:string;
  reserved_from?:any;
  reserved_to?:any;
  reservation_type?:boolean;
  testActive?:boolean;
}