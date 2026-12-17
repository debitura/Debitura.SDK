# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto

How the close resolved a closure request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**request_id** | **str** |  | 
**kind** | **str** | feeInvoiced, feeWaived or closedWithoutFee | 
**fee_amount** | **float** |  | [optional] 
**currency_code** | **str** |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto_dict = debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto from a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto.from_dict(debitura_web_external_customer_api_models_cases_requests_case_closure_outcome_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


