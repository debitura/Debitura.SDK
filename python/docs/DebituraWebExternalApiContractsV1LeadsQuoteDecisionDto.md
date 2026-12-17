# DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto

How this quote can be decided through the API, and the exact words the person confirms.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**can_decide** | **bool** | True when the quote is pending and can be accepted or declined through the API. | [optional] 
**kind** | **str** | &#x60;marketplace&#x60;, &#x60;legal&#x60;, or &#x60;portalOnly&#x60; (decided in the Creditor app only). | 
**decline_pauses_case** | **bool** | True when declining pauses the case (a Required legal quote); only a signed-in person may then decline. | [optional] 
**decline_closes_case** | **bool** | True when declining closes the quote request and the case: a marketplace quote that is the last one still open after the partners finished quoting. | [optional] 
**confirmation_version** | **str** | The confirmation version to send with a decision made through a connected assistant. | [optional] 
**accept_wording** | **str** | The exact sentence the person confirms to accept. | 
**decline_wording** | **str** | The exact sentence the person confirms to decline. | 
**approval_url** | **str** | Opens this quote&#39;s approve dialog in the Creditor app. | 
**decline_url** | **str** | Opens this quote&#39;s decline dialog in the Creditor app. | 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_quote_decision_dto import DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto from a JSON string
debitura_web_external_api_contracts_v1_leads_quote_decision_dto_instance = DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_leads_quote_decision_dto_dict = debitura_web_external_api_contracts_v1_leads_quote_decision_dto_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto from a dict
debitura_web_external_api_contracts_v1_leads_quote_decision_dto_from_dict = DebituraWebExternalApiContractsV1LeadsQuoteDecisionDto.from_dict(debitura_web_external_api_contracts_v1_leads_quote_decision_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


