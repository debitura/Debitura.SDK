# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | **str** |  | 
**closed_at** | **datetime** |  | 
**partner_notified** | **bool** |  | 
**replayed** | **bool** | True when an earlier call already withdrew the case; nothing was done again | 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt_dict = debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt from a dict
debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt.from_dict(debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


