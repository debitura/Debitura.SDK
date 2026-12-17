# debitura_debt_collection.CasesApi

All URIs are relative to *https://customer-api.debitura.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cases_by_creditor_reference_creditor_reference_get**](CasesApi.md#cases_by_creditor_reference_creditor_reference_get) | **GET** /cases/by-creditor-reference/{creditorReference} | Fetch case by creditor reference
[**cases_by_creditor_reference_get**](CasesApi.md#cases_by_creditor_reference_get) | **GET** /cases/by-creditor-reference | Fetch case by creditor reference using a query parameter
[**cases_case_reference_case_reference_get**](CasesApi.md#cases_case_reference_case_reference_get) | **GET** /cases/case-reference/{caseReference} | Fetch case by reference
[**cases_get**](CasesApi.md#cases_get) | **GET** /cases | List collection cases
[**cases_id_chats_get**](CasesApi.md#cases_id_chats_get) | **GET** /cases/{id}/chats | Fetch case chats
[**cases_id_chats_post**](CasesApi.md#cases_id_chats_post) | **POST** /cases/{id}/chats | Send a chat message
[**cases_id_closure_preview_post**](CasesApi.md#cases_id_closure_preview_post) | **POST** /cases/{id}/closure/preview | Preview closing a case
[**cases_id_contract_status_get**](CasesApi.md#cases_id_contract_status_get) | **GET** /cases/{id}/contract-status | Get contract signing status for a case
[**cases_id_exclusive_period_get**](CasesApi.md#cases_id_exclusive_period_get) | **GET** /cases/{id}/exclusive-period | Get exclusive collection period chain
[**cases_id_files_get**](CasesApi.md#cases_id_files_get) | **GET** /cases/{id}/files | Get case files
[**cases_id_files_post**](CasesApi.md#cases_id_files_post) | **POST** /cases/{id}/files | Upload a file to a case
[**cases_id_get**](CasesApi.md#cases_id_get) | **GET** /cases/{id} | Fetch case by ID
[**cases_id_payments_get**](CasesApi.md#cases_id_payments_get) | **GET** /cases/{id}/payments | Fetch case payments
[**cases_id_quote_requests_get**](CasesApi.md#cases_id_quote_requests_get) | **GET** /cases/{id}/quote-requests | List quote requests for a case
[**cases_id_quote_requests_quote_request_id_get**](CasesApi.md#cases_id_quote_requests_quote_request_id_get) | **GET** /cases/{id}/quote-requests/{quoteRequestId} | Get quote request details
[**cases_id_quote_requests_quote_request_id_quotes_get**](CasesApi.md#cases_id_quote_requests_quote_request_id_quotes_get) | **GET** /cases/{id}/quote-requests/{quoteRequestId}/quotes | List quotes for a quote request
[**cases_id_quote_requests_quote_request_id_quotes_quote_id_get**](CasesApi.md#cases_id_quote_requests_quote_request_id_quotes_quote_id_get) | **GET** /cases/{id}/quote-requests/{quoteRequestId}/quotes/{quoteId} | Get quote details
[**cases_id_tasks_get**](CasesApi.md#cases_id_tasks_get) | **GET** /cases/{id}/tasks | List tasks for a case
[**cases_id_timeline_get**](CasesApi.md#cases_id_timeline_get) | **GET** /cases/{id}/timeline | Fetch case timeline
[**cases_id_validation_get**](CasesApi.md#cases_id_validation_get) | **GET** /cases/{id}/validation | Get full validation detail for a case
[**cases_id_validation_responses_post**](CasesApi.md#cases_id_validation_responses_post) | **POST** /cases/{id}/validation/responses | Answer a case validation request
[**cases_id_withdraw_post**](CasesApi.md#cases_id_withdraw_post) | **POST** /cases/{id}/withdraw | Withdraw a case after its collection period
[**cases_post**](CasesApi.md#cases_post) | **POST** /cases | Create collection case
[**cases_preview_post**](CasesApi.md#cases_preview_post) | **POST** /cases/preview | Preview case eligibility and requirements


# **cases_by_creditor_reference_creditor_reference_get**
> DebituraWebExternalApiContractsV1CasesInvoiceDto cases_by_creditor_reference_creditor_reference_get(creditor_reference)

Fetch case by creditor reference

Returns case details for the provided creditor reference. The creditor reference is your own unique identifier for the case, as provided when the case was created. For a reference containing `/` or `\\`, use the query form and URL-encode the value.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_dto import DebituraWebExternalApiContractsV1CasesInvoiceDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    creditor_reference = 'creditor_reference_example' # str | 

    try:
        # Fetch case by creditor reference
        api_response = api_instance.cases_by_creditor_reference_creditor_reference_get(creditor_reference)
        print("The response of CasesApi->cases_by_creditor_reference_creditor_reference_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_by_creditor_reference_creditor_reference_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **creditor_reference** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceDto**](DebituraWebExternalApiContractsV1CasesInvoiceDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Case found |  -  |
**400** | Creditor reference missing or empty |  -  |
**404** | No case found with this creditor reference |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_by_creditor_reference_get**
> DebituraWebExternalApiContractsV1CasesInvoiceDto cases_by_creditor_reference_get(creditor_reference)

Fetch case by creditor reference using a query parameter

Returns case details for your own reference as supplied when the case was created. URL-encode the `creditorReference` value. For example, use `?creditorReference=2026%2F001` for `2026/001`.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_dto import DebituraWebExternalApiContractsV1CasesInvoiceDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    creditor_reference = 'creditor_reference_example' # str | 

    try:
        # Fetch case by creditor reference using a query parameter
        api_response = api_instance.cases_by_creditor_reference_get(creditor_reference)
        print("The response of CasesApi->cases_by_creditor_reference_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_by_creditor_reference_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **creditor_reference** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceDto**](DebituraWebExternalApiContractsV1CasesInvoiceDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Case found |  -  |
**400** | Creditor reference missing or empty |  -  |
**404** | No case found with this creditor reference |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_case_reference_case_reference_get**
> DebituraWebExternalApiContractsV1CasesInvoiceDto cases_case_reference_case_reference_get(case_reference)

Fetch case by reference

Returns case details for the provided Debitura case reference (example: Q8OAXF3W).

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_dto import DebituraWebExternalApiContractsV1CasesInvoiceDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    case_reference = 'case_reference_example' # str | 

    try:
        # Fetch case by reference
        api_response = api_instance.cases_case_reference_case_reference_get(case_reference)
        print("The response of CasesApi->cases_case_reference_case_reference_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_case_reference_case_reference_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **case_reference** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceDto**](DebituraWebExternalApiContractsV1CasesInvoiceDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Case found |  -  |
**400** | Reference missing or reference is not a collection case |  -  |
**404** | Reference not found or case does not belong to your account |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_get**
> DebituraWebExternalApiContractsV1CasesInvoiceListDto cases_get(page=page, page_size=page_size, debtor_ids=debtor_ids, ids=ids, statuses=statuses, division_ids=division_ids, sort=sort)

List collection cases

Returns a paginated list of collection cases for your account.  **Pagination:** - page (default: 1) - Page number, starting from 1 - pageSize (default: 10, max: 100) - Number of results per page  **Filters:** - statuses - Filter by case lifecycle status (comma-separated list)   Valid values: PendingContractSigning, PendingVerificationInternal, PendingVerification,   NeedsAdditionalDetails, Leads, LeadsQuoteGiven, Active, Paused, Closed, Merged   (case-insensitive; both name and description forms accepted) - divisionIds - Filter by creditor division IDs (comma-separated GUIDs, for multi-division creditors) - debtorIds - Filter by specific debtor IDs (comma-separated GUIDs) - ids - Filter by specific case IDs (comma-separated GUIDs)  **Sorting:** - sort - Sort field and direction (format: 'field:direction')   Valid sort fields: DateCreated, DateUpdated, DateFinished, DateCollectionStarted,   DueDate, Date, GrossAmount, Remainder, InterestFees, CollectionFees, ReminderFees,   Lifecycle, CloseCode, ClaimType, Reference, CreditorReference, CollectionPartnerReference,   Type, Classification, Debtor, Creditor, Country, ExclusivityEndDate, ActiveCollectionPeriodEndDate,   PaymentTotalSum, CurrentPhase, CollectionPartner, Jurisdiction,   ManagedByPartner, CreditorDivision, AssignedCollectorUser, AssignedCreditorUser,   AssignedManagingPartnerUser, ReferralPartner   Examples: 'DateCreated:desc', 'DueDate:asc', 'GrossAmount:desc'   Unknown fields return HTTP 400. Equal values are ordered by case ID in the last requested direction.  **Response:** - Returns InvoiceListApiDTO with page metadata and cases array - Page metadata includes: totalResults, currentPage, skipped, pageSize

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_list_dto import DebituraWebExternalApiContractsV1CasesInvoiceListDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    page = 56 # int |  (optional)
    page_size = 56 # int |  (optional)
    debtor_ids = ['debtor_ids_example'] # List[str] |  (optional)
    ids = ['ids_example'] # List[str] |  (optional)
    statuses = ['statuses_example'] # List[str] | Filter by case lifecycle status. Valid values: PendingContractSigning, PendingVerificationInternal, PendingVerification, NeedsAdditionalDetails, Leads, LeadsQuoteGiven, Active, Paused, Closed, Merged (case-insensitive; both name and description forms accepted). (optional)
    division_ids = ['division_ids_example'] # List[str] | Optional list of division IDs to filter by (optional)
    sort = 'sort_example' # str | Optional sorting string \"Field[:asc|desc][,Field2[:asc|desc]]…\". Valid sort fields: DateCreated, DateUpdated, DateFinished, DateCollectionStarted, DueDate, Date, GrossAmount, Remainder, InterestFees, CollectionFees, ReminderFees, Lifecycle, CloseCode. Examples: 'DateCreated:desc', 'DueDate:asc'. Unknown fields are silently ignored. (optional)

    try:
        # List collection cases
        api_response = api_instance.cases_get(page=page, page_size=page_size, debtor_ids=debtor_ids, ids=ids, statuses=statuses, division_ids=division_ids, sort=sort)
        print("The response of CasesApi->cases_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **page** | **int**|  | [optional] 
 **page_size** | **int**|  | [optional] 
 **debtor_ids** | [**List[str]**](str.md)|  | [optional] 
 **ids** | [**List[str]**](str.md)|  | [optional] 
 **statuses** | [**List[str]**](str.md)| Filter by case lifecycle status. Valid values: PendingContractSigning, PendingVerificationInternal, PendingVerification, NeedsAdditionalDetails, Leads, LeadsQuoteGiven, Active, Paused, Closed, Merged (case-insensitive; both name and description forms accepted). | [optional] 
 **division_ids** | [**List[str]**](str.md)| Optional list of division IDs to filter by | [optional] 
 **sort** | **str**| Optional sorting string \&quot;Field[:asc|desc][,Field2[:asc|desc]]…\&quot;. Valid sort fields: DateCreated, DateUpdated, DateFinished, DateCollectionStarted, DueDate, Date, GrossAmount, Remainder, InterestFees, CollectionFees, ReminderFees, Lifecycle, CloseCode. Examples: &#39;DateCreated:desc&#39;, &#39;DueDate:asc&#39;. Unknown fields are silently ignored. | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceListDto**](DebituraWebExternalApiContractsV1CasesInvoiceListDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List returned |  -  |
**400** | Invalid query parameters |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_chats_get**
> List[DebituraWebExternalApiContractsV1ChatsChatDto] cases_id_chats_get(id)

Fetch case chats

Returns all chat messages attached to the case.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_chats_chat_dto import DebituraWebExternalApiContractsV1ChatsChatDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Fetch case chats
        api_response = api_instance.cases_id_chats_get(id)
        print("The response of CasesApi->cases_id_chats_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_chats_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**List[DebituraWebExternalApiContractsV1ChatsChatDto]**](DebituraWebExternalApiContractsV1ChatsChatDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Chats returned |  -  |
**400** | ID missing |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_chats_post**
> DebituraWebExternalApiContractsV1ChatsChatDto cases_id_chats_post(id, debitura_web_external_api_contracts_v1_chats_send_chat_request=debitura_web_external_api_contracts_v1_chats_send_chat_request)

Send a chat message

Posts a new chat message on a case, visible to both you and the collection partner.  **Message Details:** - The message is attributed to the team member identified by `userId` - The collection partner will receive an email notification about the new message - Messages appear in the case chat timeline in chronological order  **Prerequisites:** - The case must exist and belong to your account - The `userId` must be a valid user ID from `GET /users` belonging to your team  **Use Case:** Use this endpoint to communicate with collection partners about case progress, provide additional information, or respond to partner questions. Messages sent via this endpoint are equivalent to messages sent through the creditor portal chat.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_chats_chat_dto import DebituraWebExternalApiContractsV1ChatsChatDto
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_chats_send_chat_request import DebituraWebExternalApiContractsV1ChatsSendChatRequest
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    debitura_web_external_api_contracts_v1_chats_send_chat_request = debitura_debt_collection.DebituraWebExternalApiContractsV1ChatsSendChatRequest() # DebituraWebExternalApiContractsV1ChatsSendChatRequest |  (optional)

    try:
        # Send a chat message
        api_response = api_instance.cases_id_chats_post(id, debitura_web_external_api_contracts_v1_chats_send_chat_request=debitura_web_external_api_contracts_v1_chats_send_chat_request)
        print("The response of CasesApi->cases_id_chats_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_chats_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_chats_send_chat_request** | [**DebituraWebExternalApiContractsV1ChatsSendChatRequest**](DebituraWebExternalApiContractsV1ChatsSendChatRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1ChatsChatDto**](DebituraWebExternalApiContractsV1ChatsChatDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Chat message sent successfully |  -  |
**400** | Validation error — missing fields, invalid userId, or invalid request body |  -  |
**404** | Case not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_closure_preview_post**
> DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto cases_id_closure_preview_post(id, debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request=debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request)

Preview closing a case

Shows what happens if the case is closed now: withdraw at once (the period has ended), send a closure request with a reason, or close it in the portal. Returns what the client may owe, the sentence the person must agree to, and any open closure request. Changes nothing.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_preview_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request = debitura_debt_collection.DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest() # DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest |  (optional)

    try:
        # Preview closing a case
        api_response = api_instance.cases_id_closure_preview_post(id, debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request=debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request)
        print("The response of CasesApi->cases_id_closure_preview_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_closure_preview_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **debitura_web_external_customer_api_models_cases_requests_case_closure_preview_request** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseClosurePreviewDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | What closing the case would do |  -  |
**400** | Invalid case ID, details or team member |  -  |
**403** | The person has no access to this case |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_contract_status_get**
> DebituraWebExternalApiContractsV1CasesCaseContractStatusApiDTO cases_id_contract_status_get(id)

Get contract signing status for a case

Returns the signing status of the SDCA (Standard Debt Collection Agreement), PoA (Power of Attorney), and Jurisdiction Pricing Appendix for a case.  **Use case:** When a case is stuck in PendingContractSigning, use this endpoint to determine which contract is missing and get the signing URL.  **Response:** - sdca: Always present — shows whether the debt collection agreement is signed - poa: Present only if a collection partner is assigned — shows whether the power of attorney is signed for that partner - NeedsPoaSigning: true when the case is blocked because a required PoA or Jurisdiction Pricing Appendix has not been signed - Each contract item includes a solutionUrl if signing or re-signing is needed - The solutionUrl is context-aware: referral partner bearer tokens get referral onboarding URLs, API keys get creditor app URLs

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_case_contract_status_api_dto import DebituraWebExternalApiContractsV1CasesCaseContractStatusApiDTO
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Get contract signing status for a case
        api_response = api_instance.cases_id_contract_status_get(id)
        print("The response of CasesApi->cases_id_contract_status_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_contract_status_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesCaseContractStatusApiDTO**](DebituraWebExternalApiContractsV1CasesCaseContractStatusApiDTO.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Contract status returned |  -  |
**400** | ID missing, empty, or not a collection case |  -  |
**404** | Case not found, deleted, or does not belong to your account |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_exclusive_period_get**
> DebituraWebExternalApiContractsV1CasesExclusivePeriodDto cases_id_exclusive_period_get(id)

Get exclusive collection period chain

Returns the full exclusive collection period chain for a case, including the initial period and any extensions triggered by debtor actions (promise to pay, payment agreement, or actual payment).

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_exclusive_period_dto import DebituraWebExternalApiContractsV1CasesExclusivePeriodDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Get exclusive collection period chain
        api_response = api_instance.cases_id_exclusive_period_get(id)
        print("The response of CasesApi->cases_id_exclusive_period_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_exclusive_period_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesExclusivePeriodDto**](DebituraWebExternalApiContractsV1CasesExclusivePeriodDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Chain returned |  -  |
**400** | ID missing or empty |  -  |
**404** | Case not found, does not belong to your account, or no collection period exists |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_files_get**
> List[DebituraWebExternalApiContractsV1FilesCaseFileDto] cases_id_files_get(id)

Get case files

Returns all files associated with the specified case.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_files_case_file_dto import DebituraWebExternalApiContractsV1FilesCaseFileDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Get case files
        api_response = api_instance.cases_id_files_get(id)
        print("The response of CasesApi->cases_id_files_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_files_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**List[DebituraWebExternalApiContractsV1FilesCaseFileDto]**](DebituraWebExternalApiContractsV1FilesCaseFileDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Files retrieved successfully |  -  |
**400** | Invalid case ID |  -  |
**404** | Case not found |  -  |
**500** | Server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_files_post**
> DebituraWebExternalApiContractsV1FilesCaseFileDto cases_id_files_post(id, file, description=description, document_type=document_type)

Upload a file to a case

Uploads a file and associates it with a case.  File requirements: - Maximum file size: 25MB - Allowed file types: PDF (.pdf), Excel (.xls, .xlsx), CSV (.csv), Text (.TXT), Images (.jpg, .jpeg, .png, .gif)  The file will be stored securely and associated with the specified case. When the case is waiting for more information and has a collecting partner, Debitura creates a task for that partner to review the response or reuses the open task. Then complete the MoreInfoNeeded task with POST /tasks/{taskId}/complete.  Document type (optional, case-insensitive). Omit it when you do not know it; the file is then stored as not specified. - OriginalInvoice - Invoice or credit note - AccountStatement - Statement of account - Contract - Contract or agreement - TermsAndConditions - Terms and conditions - ProofOfDelivery - Order or proof of delivery - DemandLetter - Reminder or demand letter - Correspondence - Correspondence with the debtor - PaymentProof - Proof of payment - CourtDocument - Court or legal document - IdentityDocument - Identity document - CaseSummary - Case summary - Miscellaneous - Other  Still accepted for existing integrations: DebtorDocuments, CreditorDocuments, PartnerDocuments. Any other value is rejected with 400 and error InvalidDocumentType.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_files_case_file_dto import DebituraWebExternalApiContractsV1FilesCaseFileDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    file = None # bytearray | 
    description = 'description_example' # str |  (optional)
    document_type = 'document_type_example' # str |  (optional)

    try:
        # Upload a file to a case
        api_response = api_instance.cases_id_files_post(id, file, description=description, document_type=document_type)
        print("The response of CasesApi->cases_id_files_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_files_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **file** | **bytearray**|  | 
 **description** | **str**|  | [optional] 
 **document_type** | **str**|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1FilesCaseFileDto**](DebituraWebExternalApiContractsV1FilesCaseFileDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | File uploaded successfully |  -  |
**400** | Invalid request |  -  |
**404** | Case not found |  -  |
**413** | File too large |  -  |
**415** | Unsupported file type |  -  |
**500** | Server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_get**
> DebituraWebExternalApiContractsV1CasesInvoiceDto cases_id_get(id)

Fetch case by ID

Returns case details for the provided Debitura case ID (a GUID).

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_dto import DebituraWebExternalApiContractsV1CasesInvoiceDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Fetch case by ID
        api_response = api_instance.cases_id_get(id)
        print("The response of CasesApi->cases_id_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceDto**](DebituraWebExternalApiContractsV1CasesInvoiceDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Case found |  -  |
**400** | ID missing, empty, or ID is not a collection case |  -  |
**404** | Case not found, deleted, or does not belong to your account |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_payments_get**
> List[DebituraWebExternalApiContractsV1PaymentsPaymentDto] cases_id_payments_get(id)

Fetch case payments

Returns every payment recorded on the case.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_payments_payment_dto import DebituraWebExternalApiContractsV1PaymentsPaymentDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Fetch case payments
        api_response = api_instance.cases_id_payments_get(id)
        print("The response of CasesApi->cases_id_payments_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_payments_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**List[DebituraWebExternalApiContractsV1PaymentsPaymentDto]**](DebituraWebExternalApiContractsV1PaymentsPaymentDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Payments returned |  -  |
**400** | ID missing |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_quote_requests_get**
> DebituraWebExternalApiContractsV1LeadsLeadListDto cases_id_quote_requests_get(id)

List quote requests for a case

Returns all quote requests for the specified case. Multiple quote requests can exist per case.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_list_dto import DebituraWebExternalApiContractsV1LeadsLeadListDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # List quote requests for a case
        api_response = api_instance.cases_id_quote_requests_get(id)
        print("The response of CasesApi->cases_id_quote_requests_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_quote_requests_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadListDto**](DebituraWebExternalApiContractsV1LeadsLeadListDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quote requests returned |  -  |
**400** | Invalid case ID |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_quote_requests_quote_request_id_get**
> DebituraWebExternalApiContractsV1LeadsLeadDetailDto cases_id_quote_requests_quote_request_id_get(id, quote_request_id)

Get quote request details

Returns detailed information for a specific quote request including computed properties.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_detail_dto import DebituraWebExternalApiContractsV1LeadsLeadDetailDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    quote_request_id = 'quote_request_id_example' # str | 

    try:
        # Get quote request details
        api_response = api_instance.cases_id_quote_requests_quote_request_id_get(id, quote_request_id)
        print("The response of CasesApi->cases_id_quote_requests_quote_request_id_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_quote_requests_quote_request_id_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **quote_request_id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadDetailDto**](DebituraWebExternalApiContractsV1LeadsLeadDetailDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quote request found |  -  |
**400** | Invalid ID |  -  |
**404** | Quote request or case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_quote_requests_quote_request_id_quotes_get**
> DebituraWebExternalApiContractsV1LeadsLeadQuoteListDto cases_id_quote_requests_quote_request_id_quotes_get(id, quote_request_id)

List quotes for a quote request

Returns all partner quotes received for the specified quote request.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_quote_list_dto import DebituraWebExternalApiContractsV1LeadsLeadQuoteListDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    quote_request_id = 'quote_request_id_example' # str | 

    try:
        # List quotes for a quote request
        api_response = api_instance.cases_id_quote_requests_quote_request_id_quotes_get(id, quote_request_id)
        print("The response of CasesApi->cases_id_quote_requests_quote_request_id_quotes_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_quote_requests_quote_request_id_quotes_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **quote_request_id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadQuoteListDto**](DebituraWebExternalApiContractsV1LeadsLeadQuoteListDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quotes returned |  -  |
**400** | Invalid ID |  -  |
**404** | Quote request or case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_quote_requests_quote_request_id_quotes_quote_id_get**
> DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto cases_id_quote_requests_quote_request_id_quotes_quote_id_get(id, quote_request_id, quote_id)

Get quote details

Returns complete details for a specific quote including full pricing breakdown, its termsFingerprint, and `decision`: whether and how it can be accepted or declined through this API (POST …/accept, …/decline), the exact wording a person confirms, and the Creditor app links that open the decision.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_leads_lead_quote_detail_dto import DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    quote_request_id = 'quote_request_id_example' # str | 
    quote_id = 'quote_id_example' # str | 

    try:
        # Get quote details
        api_response = api_instance.cases_id_quote_requests_quote_request_id_quotes_quote_id_get(id, quote_request_id, quote_id)
        print("The response of CasesApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_quote_requests_quote_request_id_quotes_quote_id_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **quote_request_id** | **str**|  | 
 **quote_id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto**](DebituraWebExternalApiContractsV1LeadsLeadQuoteDetailDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Quote found |  -  |
**400** | Invalid ID |  -  |
**404** | Quote, quote request, or case not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_tasks_get**
> List[DebituraWebExternalApiContractsV1TasksTaskDto] cases_id_tasks_get(id, status=status, type=type)

List tasks for a case

Returns every open task (action-item) attached to this specific case. Same data as GET /tasks, scoped to one case — use this when you're already working a specific case and want just its outstanding tasks.  **Task scope:** use GET /tasks for account-level tasks such as SignContract, account-level AssignBankAccount, and lead-scoped tasks such as SelectQuoteWinner. An AssignBankAccount request for this case appears here.  **Note:** the quote-review tasks (IncumbentLegalQuotePending, ReviewQuotes) DO appear here — they are attached to the case — but they are decided on the lead behind it, so they normally carry a `leadId` and their solutionUrl points at that lead rather than this case. On the rare row with no lead recorded, `leadId` is null and solutionUrl falls back to this case's page.  Each task carries `category` (setup or case) and `actions`, the API calls that act on it — see GET /tasks.  **Filtering:** - status (default: Open) — Open or Solved - type (repeatable, e.g. ?type=ReplyToChat) — restrict to specific task types  No pagination — a single case has few tasks.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_dto import DebituraWebExternalApiContractsV1TasksTaskDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    status = 'Open' # str |  (optional) (default to 'Open')
    type = ['type_example'] # List[str] |  (optional)

    try:
        # List tasks for a case
        api_response = api_instance.cases_id_tasks_get(id, status=status, type=type)
        print("The response of CasesApi->cases_id_tasks_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_tasks_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **status** | **str**|  | [optional] [default to &#39;Open&#39;]
 **type** | [**List[str]**](str.md)|  | [optional] 

### Return type

[**List[DebituraWebExternalApiContractsV1TasksTaskDto]**](DebituraWebExternalApiContractsV1TasksTaskDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Tasks returned |  -  |
**400** | ID missing, or invalid status/type filter |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_timeline_get**
> DebituraWebExternalApiContractsV1CasesCaseTimelineResponse cases_id_timeline_get(id)

Fetch case timeline

Returns the full event timeline for the case along with the current engagement phase.  **Response shape:** - `items` — chronological list of timeline events - `currentEngagementPhase` — current phase of the active engagement: \"Pre-legal\", \"Legal\", or \"Enforcement\". Null when no active engagement exists.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_case_timeline_response import DebituraWebExternalApiContractsV1CasesCaseTimelineResponse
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Fetch case timeline
        api_response = api_instance.cases_id_timeline_get(id)
        print("The response of CasesApi->cases_id_timeline_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_timeline_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1CasesCaseTimelineResponse**](DebituraWebExternalApiContractsV1CasesCaseTimelineResponse.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Timeline returned |  -  |
**400** | ID missing |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_validation_get**
> DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto cases_id_validation_get(id)

Get full validation detail for a case

Returns creditor-facing status and, when there is an actionable request, the run ID, portal URL and current unanswered question.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_customer_case_validation_status_dto import DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 

    try:
        # Get full validation detail for a case
        api_response = api_instance.cases_id_validation_get(id)
        print("The response of CasesApi->cases_id_validation_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_validation_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 

### Return type

[**DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto**](DebituraWebExternalCustomerAPIModelsCasesRequestsCustomerCaseValidationStatusDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Validation status |  -  |
**400** | Invalid case ID or case type |  -  |
**403** | Actor does not have access |  -  |
**404** | Case not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_validation_responses_post**
> DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseReceipt cases_id_validation_responses_post(id, idempotency_key, debitura_web_external_customer_api_models_cases_requests_case_validation_response_request=debitura_web_external_customer_api_models_cases_requests_case_validation_response_request)

Answer a case validation request

Submit a complete answer to the current validation run. Repeat the same answer and Idempotency-Key to recover the receipt. Changes to price or partner and evidence files require the portal.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_validation_response_receipt import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseReceipt
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_validation_response_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    idempotency_key = 'idempotency_key_example' # str | 
    debitura_web_external_customer_api_models_cases_requests_case_validation_response_request = debitura_debt_collection.DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest() # DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest |  (optional)

    try:
        # Answer a case validation request
        api_response = api_instance.cases_id_validation_responses_post(id, idempotency_key, debitura_web_external_customer_api_models_cases_requests_case_validation_response_request=debitura_web_external_customer_api_models_cases_requests_case_validation_response_request)
        print("The response of CasesApi->cases_id_validation_responses_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_validation_responses_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **idempotency_key** | **str**|  | 
 **debitura_web_external_customer_api_models_cases_requests_case_validation_response_request** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseReceipt**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseValidationResponseReceipt.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Accepted response or replay |  -  |
**400** | Invalid answer, or a validation problem for a malformed request |  -  |
**403** | Actor does not have access |  -  |
**404** | Case not found |  -  |
**409** | Run, submission or idempotency conflict |  -  |
**422** | PriceChangeConfirmationRequired or ValidationEvidenceRequiresPortal |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_id_withdraw_post**
> DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt cases_id_withdraw_post(id, debitura_web_external_customer_api_models_cases_requests_case_withdraw_request=debitura_web_external_customer_api_models_cases_requests_case_withdraw_request)

Withdraw a case after its collection period

Closes the case at once, free of charge, when the preview returned path \"withdraw\". The partner is told to stop all collection. This cannot be undone. Calling it again returns the earlier withdrawal.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_withdraw_receipt import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt
from debitura_debt_collection.models.debitura_web_external_customer_api_models_cases_requests_case_withdraw_request import DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    id = 'id_example' # str | 
    debitura_web_external_customer_api_models_cases_requests_case_withdraw_request = debitura_debt_collection.DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest() # DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest |  (optional)

    try:
        # Withdraw a case after its collection period
        api_response = api_instance.cases_id_withdraw_post(id, debitura_web_external_customer_api_models_cases_requests_case_withdraw_request=debitura_web_external_customer_api_models_cases_requests_case_withdraw_request)
        print("The response of CasesApi->cases_id_withdraw_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_id_withdraw_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **str**|  | 
 **debitura_web_external_customer_api_models_cases_requests_case_withdraw_request** | [**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt**](DebituraWebExternalCustomerAPIModelsCasesRequestsCaseWithdrawReceipt.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The case is closed |  -  |
**400** | Invalid details or team member |  -  |
**403** | The person has no access to this case |  -  |
**404** | Case not found |  -  |
**409** | ClosureConflict: the case changed since the preview |  -  |
**422** | ClosureUseRequest or ClosurePortalRequired |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_post**
> DebituraWebExternalApiContractsV1CasesInvoiceDto cases_post(idempotency_key=idempotency_key, debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model=debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model)

Create collection case

Creates a new collection case for debt collection.  **Test Mode:** - Set isTest=true to create a test case (case IS created in the database but marked as test data) - Test cases are excluded from production metrics and can be easily filtered or deleted - Use test mode for integration testing and development  **Debtor Rules:** - debtor.type must be \"Company\" or \"Private\"   - Company → debtor.name is mandatory (company name)   - Private → debtor.name is mandatory (person's full name)  **Geographic Rules:** - debtor.countryAlpha2 (ISO 3166-1 alpha-2) is always required - debtor.state is a free-text region description - For US debtors: debtor.stateAlpha2 (two-letter state code) is also required – debtor.state is ignored in that scenario - Customer API submissions are limited to cases that match an exclusive pre-legal partner.   If no eligible partner matches, the API returns 422 and does not create a case. The   interactive portal's custom-quote/network-lead fallback is not available through this API.  **Claim Amount and Aging — three ways to send it:** 1. `amountToRecover` plus a single `dueDate` 2. `amountToRecover` plus the cumulative `amountToRecoverOver6/12/24Months` buckets 3. `claimLines[]` — send the unpaid invoices and let us do the arithmetic (recommended for multi-invoice claims)  ``` \"claimLines\": [   { \"dueDate\": \"2024-01-15\", \"amount\": 423.42, \"reference\": \"INV-1001\" },   { \"dueDate\": \"2025-05-02\", \"amount\": 700.87, \"reference\": \"INV-1042\" } ] ```  - `amount` is the **outstanding balance** on that invoice — what the debtor still owes on it, already   net of payments received and credit notes issued. It is not the invoice's original face value.   Leave fully settled invoices out; every amount must be greater than zero, with at most 2 decimals. - We derive `amountToRecover` and all three age buckets from the lines, so send `claimLines`   **instead of** `amountToRecover` and the `amountToRecoverOver6/12/24Months` fields. Sending both is a 400. - Use `claimLines` whenever the debtor has already part-paid: it is the only way to express an honest   age profile on a part-paid claim, because the buckets are then computed on the same outstanding   balances the total is computed on. - `claimLines` is a pricing input only. It is not stored and is not shown to the collecting partner —   include a per-invoice breakdown in `comments` if the partner needs to see one. - Maximum 1000 lines. Per-line errors are returned keyed by index, e.g. `ClaimLines[2].DueDate`. - If you omit the case-level `dueDate`, it is set to the oldest due date across your lines — so in that   case `date` must not be later than the earliest `claimLines` due date, or the request is rejected with   a 400 on `date`. Send an explicit `dueDate` if you need a different case due date.  **Optional Parameters:** - creditorDivisionId - Assign case to a specific division (for multi-division creditors) - allowPendingContracts - Accept cases with unsigned contracts in 'PendingContractSigning' status instead of returning 422  **Error Responses:** - 400: Field validation errors (returns JSON object with field names as keys and error arrays as values) - 422: Business rule violations (returns BusinessErrorResponseApiDTO with type, message, and solutionUrl) - 500: Server errors

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_invoice_dto import DebituraWebExternalApiContractsV1CasesInvoiceDto
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model import DebituraWebExternalApiContractsV1CasesRequestsCreateCollectionCaseRequestApiViewModel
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    idempotency_key = 'idempotency_key_example' # str | Optional non-empty, non-whitespace idempotency key (max 255 characters) for safely retrying this request. If a previous request used the same key with an identical body, the original terminal response is replayed verbatim. Reusing the key with a different body returns 422 with `businessErrors[0].type: \"IdempotencyConflict\"`. Field-level 400 validation errors are not stored, so you may fix the request and retry with the same key. (optional)
    debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model = debitura_debt_collection.DebituraWebExternalApiContractsV1CasesRequestsCreateCollectionCaseRequestApiViewModel() # DebituraWebExternalApiContractsV1CasesRequestsCreateCollectionCaseRequestApiViewModel |  (optional)

    try:
        # Create collection case
        api_response = api_instance.cases_post(idempotency_key=idempotency_key, debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model=debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model)
        print("The response of CasesApi->cases_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **idempotency_key** | **str**| Optional non-empty, non-whitespace idempotency key (max 255 characters) for safely retrying this request. If a previous request used the same key with an identical body, the original terminal response is replayed verbatim. Reusing the key with a different body returns 422 with &#x60;businessErrors[0].type: \&quot;IdempotencyConflict\&quot;&#x60;. Field-level 400 validation errors are not stored, so you may fix the request and retry with the same key. | [optional] 
 **debitura_web_external_api_contracts_v1_cases_requests_create_collection_case_request_api_view_model** | [**DebituraWebExternalApiContractsV1CasesRequestsCreateCollectionCaseRequestApiViewModel**](DebituraWebExternalApiContractsV1CasesRequestsCreateCollectionCaseRequestApiViewModel.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1CasesInvoiceDto**](DebituraWebExternalApiContractsV1CasesInvoiceDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Case created |  -  |
**400** | Invalid request |  -  |
**422** | Business rule violation |  -  |
**500** | Server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cases_preview_post**
> DebituraWebExternalApiContractsV1CasesPreviewCaseResponseApiViewModel cases_preview_post(debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model=debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model)

Preview case eligibility and requirements

Preview what would happen if you submitted a case, without actually creating it.  **What This Endpoint Returns:** - IsEligible - Whether the case can be submitted (partner available) - PartnerAssignment - Which collection partner would handle the case - RequiredActions - What contracts/documents need to be signed before submission   - Standard Debt Collection Agreement (SDCA)   - Power of Attorney (PoA) for the assigned partner - PricingPreview - Estimated success fee with age-based surcharges - Jurisdiction - Geographic details  **Use This To:** 1. Check if a jurisdiction is supported before submitting 2. Determine which documents need signing before case creation 3. Get signing URLs to guide users through required actions 4. Estimate pricing including age surcharges  **Required Fields:** - AmountToRecover - Total principal amount - CurrencyCode - ISO 4217 currency code (e.g., 'DKK', 'EUR', 'USD') - Debtor.Type - 'Company' or 'Private' - Debtor.CountryAlpha2 - ISO 3166-1 alpha-2 country code - Debtor.StateAlpha2 - Required for US cases only (e.g., 'CA', 'NY')  **Optional Fields (Multi-Invoice Age Pricing):** - AmountToRecoverOver12Months - Portion over 12 months overdue - AmountToRecoverOver24Months - Portion over 24 months overdue (Both must be provided together if used) - AmountToRecoverOver6Months - Portion over 6 months overdue (optional, stored with the case; pricing uses the 12- and 24-month portions; requires Over12/Over24)  **Optional Fields (Claim Lines — recommended for multi-invoice claims):** Instead of totalling the claim and computing the buckets yourself, send the unpaid invoices:  ``` \"claimLines\": [   { \"dueDate\": \"2024-01-15\", \"amount\": 423.42, \"reference\": \"INV-1001\" },   { \"dueDate\": \"2025-05-02\", \"amount\": 700.87, \"reference\": \"INV-1042\" } ] ```  - `amount` is the **outstanding balance** on that invoice, already net of payments and credit notes. - We derive `amountToRecover` and all three age buckets from the lines and price on them, so send   `claimLines` **instead of** `amountToRecover`, the `amountToRecoverOver6/12/24Months` fields, and   `dueDate`. Combining any of those with `claimLines` is a 400. - Use `claimLines` whenever the debtor has already part-paid: it is the only way to express an honest   age profile on a part-paid claim. - Maximum 1000 lines. Per-line errors are returned keyed by index, e.g. `ClaimLines[2].DueDate`. - The same ledger produces the same quote here and on POST /cases.  **Solution URLs Are Context-Aware:** - Bearer token (referral partner) → referral onboarding URLs - XApiKey (creditor) → standard creditor app URLs  **Important Notes:** - This endpoint does NOT create a case - it only previews what would happen - A matched preview applies the same monetary admission rules as POST /cases; create revalidates all rules - Monetary refusals return AmountBelowMinimum and admissionMinimum (rule, USD amount, request-currency amount and currency code) - amountCheckUnavailable means monetary eligibility is provisional because a required conversion was unavailable - Unmatched cases remain ineligible at every amount; this API does not offer network/custom-quote submission - If multiple partners match (system limitation), the first match is returned - All required actions must be completed before calling POST /cases  **Example Workflow:** ``` 1. POST /cases/preview → Check eligibility and get signing URLs 2. User completes required actions (signs SDCA, signs PoA) 3. POST /cases → Create the actual case ```

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_preview_case_response_api_view_model import DebituraWebExternalApiContractsV1CasesPreviewCaseResponseApiViewModel
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model import DebituraWebExternalApiContractsV1CasesRequestsPreviewCaseRequestApiViewModel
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
    api_instance = debitura_debt_collection.CasesApi(api_client)
    debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model = debitura_debt_collection.DebituraWebExternalApiContractsV1CasesRequestsPreviewCaseRequestApiViewModel() # DebituraWebExternalApiContractsV1CasesRequestsPreviewCaseRequestApiViewModel |  (optional)

    try:
        # Preview case eligibility and requirements
        api_response = api_instance.cases_preview_post(debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model=debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model)
        print("The response of CasesApi->cases_preview_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling CasesApi->cases_preview_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **debitura_web_external_api_contracts_v1_cases_requests_preview_case_request_api_view_model** | [**DebituraWebExternalApiContractsV1CasesRequestsPreviewCaseRequestApiViewModel**](DebituraWebExternalApiContractsV1CasesRequestsPreviewCaseRequestApiViewModel.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1CasesPreviewCaseResponseApiViewModel**](DebituraWebExternalApiContractsV1CasesPreviewCaseResponseApiViewModel.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Preview completed |  -  |
**400** | Invalid request (validation errors) |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

