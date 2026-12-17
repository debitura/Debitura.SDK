# DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO

General coverage estimate for a claim, answered without an API key. The same estimate as Debitura's public pricing calculator: no account, partner or creditor-specific routing is applied.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**is_estimate** | **bool** | Always true: a general estimate, not an approval, a quote or the routing of a real case. | [optional] [readonly] 
**notice** | **str** | What the estimate does and does not take into account. | [optional] [readonly] 
**claim_eligibility** | [**DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO**](DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto import DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO from a JSON string
debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto_instance = DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto_dict = debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO from a dict
debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto_from_dict = DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateApiDTO.from_dict(debitura_web_external_customer_api_models_coverages_coverage_estimate_api_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


