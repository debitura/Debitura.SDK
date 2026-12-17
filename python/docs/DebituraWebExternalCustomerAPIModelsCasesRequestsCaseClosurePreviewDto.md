# DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**path** | **str** | &#x60;withdraw&#x60;, &#x60;request&#x60;, &#x60;portal&#x60; or &#x60;closed&#x60;. | 
**portal_reason** | **str** | Why the case must be closed in the portal: &#x60;noPartner&#x60;, &#x60;notActive&#x60; or &#x60;requestsUnavailable&#x60;. | [optional] 
**portal_url** | **str** |  | [optional] 
**reasons** | **List[str]** | The reasons you may give with &#x60;path: \&quot;request\&quot;&#x60;. | 
**consent** | **str** | The sentence the person must agree to before sending. Show it word for word. | [optional] 
**message** | **str** | The text the partner receives. | [optional] 
**fee_line** | **str** | What the client may owe, in words, as the portal shows it. | [optional] 
**fee_ceiling** | **float** | The most the client may owe (excl. VAT), when it can be calculated. | [optional] 
**success_fee_rate** | **float** |  | [optional] 
**claim_basis** | **float** |  | 
**known_additional_fees** | **float** |  | 
**already_earned** | **float** |  | [optional] 
**outstanding_amount** | **float** |  | 
**currency_code** | **str** |  | 
**period_end_date** | **datetime** |  | [optional] 
**days_remaining** | **int** |  | [optional] 
**recipient** | **str** |  | 
**preview_version** | **str** | Send this back unchanged; it binds what the person reviewed. | 
**pending_request** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePendingRequestDto.md) |  | [optional] 
**terms_basis** | **str** | Which terms decide what the client may owe: &#x60;standard&#x60; (the SDCA, fee calculable), &#x60;acceptedQuote&#x60;, &#x60;customTerms&#x60;, &#x60;legal&#x60;, &#x60;noPeriod&#x60;, &#x60;periodEnded&#x60; or &#x60;unavailable&#x60;. | [optional] 
**closure_outcome** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosureOutcomeDto.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto from a JSON string
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto_instance = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto_dict = debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto from a dict
debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto_from_dict = DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto.from_dict(debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


