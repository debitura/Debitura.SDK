# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expected_run_id** | **str** |  | 
**user_email** | **str** |  | [optional] 
**edits** | [**List[DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationEditInput]**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationEditInput.md) |  | [optional] 
**explanations** | [**List[DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationExplanationInput]**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationExplanationInput.md) |  | [optional] 
**admin_request_replies** | [**List[DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationAdminReplyInput]**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationAdminReplyInput.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_validation_response_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_validation_response_request_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_validation_response_request_dict = debitura_web_external_customer_api_models_cases_requests_case_validation_response_request_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest from a dict
debitura_web_external_customer_api_models_cases_requests_case_validation_response_request_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest.from_dict(debitura_web_external_customer_api_models_cases_requests_case_validation_response_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


