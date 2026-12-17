# debitura_debt_collection.QuoteDecisionsApi

All URIs are relative to *https://customer-api.debitura.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post**](QuoteDecisionsApi.md#cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post) | **POST** /cases/{id}/quote-requests/{quoteRequestId}/quotes/{quoteId}/accept | Accept a quote
[**cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post**](QuoteDecisionsApi.md#cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post) | **POST** /cases/{id}/quote-requests/{quoteRequestId}/quotes/{quoteId}/decline | Decline a quote


# **cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post**
> DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post(id, quote_request_id, quote_id, debitura_web_external_api_contracts_v1_leads_quote_decision_request=debitura_web_external_api_contracts_v1_leads_quote_decision_request)

Accept a quote

Accepts the quote: the partner gets the case on these terms (marketplace), or the case moves to the quoted legal phase with the partner already handling it (legal quote).  **Who:** accepting, and declining a Required legal quote (it pauses the case), is only for a signed-in company admin through a connected assistant (MCP), with their explicit confirmation. An API key gets 422 PersonRequired with a `solutionUrl` that opens the decision in the Creditor app. An API key may decline any other quote, naming the team member in `userEmail`.  **Confirmation** (connected assistant): `{\"confirmed\": true, \"version\": \"client-quote-decision-v1\", \"wording\": \"<the quote's decision.acceptWording or declineWording>\"}`. It is stored with the person, the time and the terms. **termsFingerprint** is the quote's current `termsFingerprint`; if the terms changed since you read them you get 422 QuoteTermsChanged.  Only marketplace quotes and the current partner's legal quote are decided here; other quotes return 422 QuoteNotDecidable with the Creditor app link. Repeating a decision that already happened returns the quote unchanged.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_quote_detail_dto import DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_quote_decision_request import DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest
from debitura_debt_collection.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://customer-api.debitura.com
# See configuration.py for a list of all supported configuration parameters.
configuration = debitura_debt_collection.Configuration(
    host = "https://customer-api.debitura.com"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure API key authorization: ApiKey
configuration.api_key['ApiKey'] = os.environ["API_KEY"]

# Uncomment below to setup prefix (e.g. Bearer) for API key, if needed
# configuration.api_key_prefix['ApiKey'] = 'Bearer'

# Configure Bearer authorization (JWT): Bearer
configuration = debitura_debt_collection.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with debitura_debt_collection.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = debitura_debt_collection.QuoteDecisionsApi(api_client)
    id = 'id_example' # str | 
    quote_request_id = 'quote_request_id_example' # str | 
    quote_id = 'quote_id_example' # str | 
    debitura_web_external_api_contracts_v1_leads_quote_decision_request = debitura_debt_collection.DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest() # DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest |  (optional)

    try:
        # Accept a quote
        api_response = api_instance.cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post(id, quote_request_id, quote_id, debitura_web_external_api_contracts_v1_leads_quote_decision_request=debitura_web_external_api_contracts_v1_leads_quote_decision_request)
        print("The response of QuoteDecisionsApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuoteDecisionsApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_accept_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **quote_request_id** | **str**|  | 
 **quote_id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_leads_quote_decision_request** | [**DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest**](DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto**](DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quote accepted (or already accepted) |  -  |
**400** | Invalid IDs or body |  -  |
**403** | The connected person is not an admin, or another person was named |  -  |
**404** | Case, quote request or quote not found |  -  |
**422** | PersonRequired, ConfirmationRequired, QuoteTermsChanged, QuoteNoLongerOpen, QuoteNotDecidable or PartnerContractNotValid |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post**
> DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post(id, quote_request_id, quote_id, debitura_web_external_api_contracts_v1_leads_quote_decision_request=debitura_web_external_api_contracts_v1_leads_quote_decision_request)

Decline a quote

Declines the quote. `declineReason` is required. Marketplace quotes: Price, Trust, Location, Expertise, Terms or Other. Legal quotes: Price, Timing, ConsideringClosing, MoreInformation or Other. `declineComment` is optional (at most 2,000 characters) and goes to the partner.  Declining a legal quote keeps the case with its partner; declining a Required legal quote also pauses the case until the partner closes or resumes it.  **Who:** accepting, and declining a Required legal quote (it pauses the case), is only for a signed-in company admin through a connected assistant (MCP), with their explicit confirmation. An API key gets 422 PersonRequired with a `solutionUrl` that opens the decision in the Creditor app. An API key may decline any other quote, naming the team member in `userEmail`.  **Confirmation** (connected assistant): `{\"confirmed\": true, \"version\": \"client-quote-decision-v1\", \"wording\": \"<the quote's decision.acceptWording or declineWording>\"}`. It is stored with the person, the time and the terms. **termsFingerprint** is the quote's current `termsFingerprint`; if the terms changed since you read them you get 422 QuoteTermsChanged.  Only marketplace quotes and the current partner's legal quote are decided here; other quotes return 422 QuoteNotDecidable with the Creditor app link. Repeating a decision that already happened returns the quote unchanged.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_quote_detail_dto import DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_quote_decision_request import DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest
from debitura_debt_collection.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://customer-api.debitura.com
# See configuration.py for a list of all supported configuration parameters.
configuration = debitura_debt_collection.Configuration(
    host = "https://customer-api.debitura.com"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure API key authorization: ApiKey
configuration.api_key['ApiKey'] = os.environ["API_KEY"]

# Uncomment below to setup prefix (e.g. Bearer) for API key, if needed
# configuration.api_key_prefix['ApiKey'] = 'Bearer'

# Configure Bearer authorization (JWT): Bearer
configuration = debitura_debt_collection.Configuration(
    access_token = os.environ["BEARER_TOKEN"]
)

# Enter a context with an instance of the API client
with debitura_debt_collection.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = debitura_debt_collection.QuoteDecisionsApi(api_client)
    id = 'id_example' # str | 
    quote_request_id = 'quote_request_id_example' # str | 
    quote_id = 'quote_id_example' # str | 
    debitura_web_external_api_contracts_v1_leads_quote_decision_request = debitura_debt_collection.DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest() # DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest |  (optional)

    try:
        # Decline a quote
        api_response = api_instance.cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post(id, quote_request_id, quote_id, debitura_web_external_api_contracts_v1_leads_quote_decision_request=debitura_web_external_api_contracts_v1_leads_quote_decision_request)
        print("The response of QuoteDecisionsApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuoteDecisionsApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_decline_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **quote_request_id** | **str**|  | 
 **quote_id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_leads_quote_decision_request** | [**DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest**](DebituraWebExternalApiContractsV1LeadsQuoteDecisionRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto**](DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quote declined (or already declined) |  -  |
**400** | Invalid IDs, body, reason or userEmail |  -  |
**403** | Another person was named through a connected assistant |  -  |
**404** | Case, quote request or quote not found |  -  |
**422** | PersonRequired, ConfirmationRequired, QuoteTermsChanged, QuoteNoLongerOpen or QuoteNotDecidable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

