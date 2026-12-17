# DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO

The coverage estimate for one claim.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | **str** | One of: Available (the estimate below applies), NeedsInput (see MissingInputs), Unavailable (Debitura does not take claims against debtors in this country), Undetermined (a temporary failure on our side; retry later — not a statement about coverage). | [optional] 
**missing_inputs** | **List[str]** | Inputs still needed for a full answer: stateName, debtorType, currencyCode or amount. | [optional] 
**jurisdiction_id** | **int** | Jurisdiction the estimate applies to, when it could be determined. | [optional] 
**debtor_type** | **str** | Company or Private, as supplied. | [optional] 
**currency_code** | **str** | ISO 4217 code the amounts below are expressed in. | [optional] 
**market_minimum_amount** | **float** | The smallest claim the marketplace takes for this jurisdiction and debtor type, in CurrencyCode. A statement about the market, independent of the claim amount. Null when it cannot be determined. | [optional] 
**standard_fee_percentage** | **float** | Estimated standard success fee for a new client in percentage points. Base only when age is omitted. | [optional] 
**admission_minimum_amount** | **float** | The minimum this claim would have to reach to be admitted, in CurrencyCode. Null when no extra floor applies. | [optional] 
**admission_floor** | **str** | Which floor AdmissionMinimumAmount comes from. One of: None, UnitedStates, NoExclusiveMatch, PartnerMinimum, PlatformMinimum. | [optional] 
**admission_floors_enforced** | **bool** | True when the admission floors were evaluated for this answer. | [optional] 
**has_exclusive_match** | **bool** | True when at least one collection partner&#39;s own rules accept this claim. | [optional] 
**meets_admission_minimum** | **bool** | True when the amount meets the applicable admission minimum. | [optional] 
**ineligibility_reason_code** | **str** | Why no collection partner&#39;s own rules accept the claim. One of: NoGeographicCoverage, AmountBelowMinimum, AmountAboveMaximum, DebtorTypeNotCovered, NotCoveredByPartnerRules, EligibilityUndetermined. | [optional] 
**us_minimum_amount_usd** | **float** | Minimum claim for United States debtors, in USD. Only present for the United States. | [optional] 
**no_exclusive_match_minimum_amount_usd** | **float** | Minimum claim in USD when no collection partner&#39;s own rules accept the claim. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto import DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO from a JSON string
debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto_instance = DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO.to_json())

# convert the object into a dict
debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto_dict = debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto_instance.to_dict()
# create an instance of DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO from a dict
debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto_from_dict = DebituraWebExternalCustomerAPIModelsCoveragesCoverageEstimateClaimApiDTO.from_dict(debitura_web_external_customer_api_models_coverages_coverage_estimate_claim_api_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


