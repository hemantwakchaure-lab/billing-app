using { billing as db } from '../db/schema';

service BillingService {

  entity BillingRecords as projection on db.BillingRecords;

  action getTotalOverdueAmount() returns Decimal(15,2);
  action getOverdueCount() returns Integer;

  action getTopCustomers() returns array of {
    CustomerID   : String;
    CustomerName : String;
    TotalAmount  : Decimal(15,2);
  };

  action getInsights() returns String;
action askAI(query: String) returns String;

}