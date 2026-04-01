namespace billing;
@UI.headerInfo: {
  typeName: 'Billing Record',
  typeNamePlural: 'Billing Records',
  title: { value: 'CustomerName' }
}

@UI.lineItem: [
  { position: 10, value: BillingDocument },
  { position: 20, value: CustomerName },
  { position: 30, value: Amount },
  { position: 40, value: Status }
]

@UI.selectionField: [
  { position: 10, value: CustomerName },
  { position: 20, value: Status }
]
entity BillingRecords {
  key BillingDocument : String(20);
  CustomerID    : String(20);
  CustomerName  : String(100);
  ContractAccount : String(20);
  InvoiceDate   : Date;
  DueDate       : Date;
  Amount        : Decimal(15,2);
  Currency      : String(5);
  Status        : String(20);
  CompanyCode   : String(10);
}