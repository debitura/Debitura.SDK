# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** |  | 
**started_by** | **str** | client, managingPartner or partner | 
**requested_at** | **datetime** |  | 
**reason_type** | **str** | paidDirectly or noLongerWanted; empty on older requests | [optional] 
**offered_fee_amount** | **float** | The exact Withdrawal Fee the partner asks you to approve (partner-started requests only) | [optional] 
**answered** | **bool** |  | 
**can_answer** | **bool** | True when you can answer it with POST /cases/{id}/closure-requests/{requestId}/response | 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto_dict = debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto from a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto.from_dict(debitura_web_external_customer_api_models_cases_requests_case_closure_pending_request_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


