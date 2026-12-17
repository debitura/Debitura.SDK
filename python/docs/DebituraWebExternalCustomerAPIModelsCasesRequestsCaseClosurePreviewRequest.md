# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest

The reason and payment report to preview. Leave everything out to see which path applies.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**reason_type** | **str** | &#x60;paidDirectly&#x60; or &#x60;noLongerWanted&#x60;. | [optional] 
**reported_amount** | **float** | With &#x60;paidDirectly&#x60;: the full outstanding amount, as a JSON number with at most two decimals. | [optional] 
**reported_date** | **str** | With &#x60;paidDirectly&#x60;: the payment date, &#x60;YYYY-MM-DD&#x60;, not in the future. | [optional] 
**reason** | **str** | Anything to add for the partner. At most 2,000 characters. | [optional] 
**user_email** | **str** | Required with an API key: the team member closing the case. A connected assistant acts as the connected person. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request_dict = debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest from a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest.from_dict(debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


