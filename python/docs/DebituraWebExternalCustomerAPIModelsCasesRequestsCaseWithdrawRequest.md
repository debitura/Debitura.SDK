# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**preview_version** | **str** | The &#x60;previewVersion&#x60; from the preview that returned &#x60;path: \&quot;withdraw\&quot;&#x60;. | 
**confirm_withdrawal** | **bool** | True when the person confirmed that the case closes now. | [optional] 
**user_email** | **str** | Required with an API key: the team member withdrawing the case. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_withdraw_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_withdraw_request_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_withdraw_request_dict = debitura_web_external_customer_api_models_cases_requests_case_withdraw_request_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest from a dict
debitura_web_external_customer_api_models_cases_requests_case_withdraw_request_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest.from_dict(debitura_web_external_customer_api_models_cases_requests_case_withdraw_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


