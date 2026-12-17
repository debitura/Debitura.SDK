# DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**needs_info** | **bool** |  | [optional] 
**creditor_responded_at** | **datetime** |  | [optional] 
**items** | [**List[DebituraDomainServicesCaseValidationCaseValidationItemDto]**](DebituraDomainServicesCaseValidationCaseValidationItemDto.md) |  | [optional] 
**response_request** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDtoResponseRequest**](DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDtoResponseRequest.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto from a JSON string
debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto_dict = debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto from a dict
debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto.from_dict(debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


