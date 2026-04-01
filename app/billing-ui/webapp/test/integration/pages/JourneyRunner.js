sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"billing/billingui/test/integration/pages/BillingRecordsList",
	"billing/billingui/test/integration/pages/BillingRecordsObjectPage"
], function (JourneyRunner, BillingRecordsList, BillingRecordsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('billing/billingui') + '/test/flp.html#app-preview',
        pages: {
			onTheBillingRecordsList: BillingRecordsList,
			onTheBillingRecordsObjectPage: BillingRecordsObjectPage
        },
        async: true
    });

    return runner;
});

