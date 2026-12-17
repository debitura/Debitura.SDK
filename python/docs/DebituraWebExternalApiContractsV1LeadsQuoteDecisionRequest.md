# DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest

Body of POST …/quotes/{quoteId}/accept and …/decline.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**terms_fingerprint** | **str** | The &#x60;termsFingerprint&#x60; of the quote as it was shown to the person. | 
**confirmation** | [**DebituraDomainServicesLeadsIncumbentQuoteConfirmation**](DebituraDomainServicesLeadsIncumbentQuoteConfirmation.md) |  | [optional] 
**user_email** | **str** | With an API key (decline only): the team member doing it. Through an assistant it is the connected person. | [optional] 
**decline_reason** | **str** | Decline only: the reason (see the endpoint description for the allowed values). | [optional] 
**decline_comment** | **str** | Decline only: an optional comment to the partner. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_quote_decision_request import DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest from a JSON string
debitura_web_external_api_contracts_v1_leads_quote_decision_request_instance = DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_leads_quote_decision_request_dict = debitura_web_external_api_contracts_v1_leads_quote_decision_request_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest from a dict
debitura_web_external_api_contracts_v1_leads_quote_decision_request_from_dict = DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest.from_dict(debitura_web_external_api_contracts_v1_leads_quote_decision_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


