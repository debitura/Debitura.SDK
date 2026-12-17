# debitura_debt_collection.TasksApi

All URIs are relative to *https://customer-api.debitura.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**tasks_get**](TasksApi.md#tasks_get) | **GET** /tasks | List your open tasks
[**tasks_task_id_complete_post**](TasksApi.md#tasks_task_id_complete_post) | **POST** /tasks/{taskId}/complete | Complete a task
[**tasks_task_id_get**](TasksApi.md#tasks_task_id_get) | **GET** /tasks/{taskId} | Get one task
[**tasks_task_id_rate_post**](TasksApi.md#tasks_task_id_rate_post) | **POST** /tasks/{taskId}/rate | Rate the collection partner
[**tasks_task_id_skip_post**](TasksApi.md#tasks_task_id_skip_post) | **POST** /tasks/{taskId}/skip | Skip a partner rating


# **tasks_get**
> DebituraWebExternalApiContractsV1TasksTaskListDto tasks_get(status=status, type=type, category=category, page=page, page_size=page_size)

List your open tasks

Returns a paginated, account-wide list of every task (action-item) your account currently has — across ALL cases, not just one. Use GET /cases/{id}/tasks instead to scope this to a single case.  **What is a task?** A task is something the platform needs YOU to do before a case can proceed — e.g. reply to a chat message, sign a contract, or assign a bank account for payouts. Tasks auto-resolve when the underlying condition clears (for example, once you reply to the case's chat, the ReplyToChat task disappears on its own) — this is a live work queue, not an append-only log; don't assume a task you've seen before is still open. Subscribe to the task.created and task.solved webhooks instead of polling.  **Every task has a solutionUrl** — an absolute link that opens the relevant page in the Creditor app.  **Some tasks also have an `action`** — a machine-readable hint for the API call that resolves the task. A ReplyToChat task for the current conversation can link to POST /cases/{caseId}/chats. Use solutionUrl to reply in an earlier conversation. Other types return `action: null`; use `actions` instead, which lists every call, including POST /tasks/{taskId}/complete for ClientInputRequired and MoreInfoNeeded.  **Some tasks also carry a `leadId`** — the lead the task is decided on. The quote-review tasks both mean a quote is waiting on YOUR decision: IncumbentLegalQuotePending — the partner already on the case has sent a legal-offer quote for you to approve or decline; ReviewQuotes — one or more quotes have arrived on the case's lead and you must choose how to proceed. The two never appear together on the same lead. Both are attached to a case, so they return `caseId` AND `leadId`, and their solutionUrl points at the lead rather than the case. The older SelectQuoteWinner task also carries a `leadId`, but is attached to the lead itself — so it has no `caseId` and never appears under GET /cases/{id}/tasks.  **Every task has a `category` and `actions`.** `category` is `setup` (a person finishes it once in the Creditor app, through solutionUrl: contracts, payout bank account, KYC, accepting a partner transfer) or `case` (day-to-day work on a case). `actions` lists every API call that acts on the open task, with the IDs filled in: `reply`, `uploadFile`, `complete`, `skip` or `rate`. An action with `needsPerson: true` can only be made by a signed-in person through a connected assistant.  **Filtering:** - status (default: Open) — Open or Solved - type (repeatable, e.g. ?type=ReplyToChat&type=SignContract) — restrict to specific task types - category — setup or case  **Pagination:** - Page (default: 1), PageSize (default: 10, max: 100)

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_list_dto import DebituraWebExternalApiContractsV1TasksTaskListDto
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
    api_instance = debitura_debt_collection.TasksApi(api_client)
    status = 'Open' # str |  (optional) (default to 'Open')
    type = ['type_example'] # List[str] |  (optional)
    category = 'category_example' # str |  (optional)
    page = 1 # int |  (optional) (default to 1)
    page_size = 10 # int |  (optional) (default to 10)

    try:
        # List your open tasks
        api_response = api_instance.tasks_get(status=status, type=type, category=category, page=page, page_size=page_size)
        print("The response of TasksApi->tasks_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->tasks_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **status** | **str**|  | [optional] [default to &#39;Open&#39;]
 **type** | [**List[str]**](str.md)|  | [optional] 
 **category** | **str**|  | [optional] 
 **page** | **int**|  | [optional] [default to 1]
 **page_size** | **int**|  | [optional] [default to 10]

### Return type

[**DebituraWebExternalApiContractsV1TasksTaskListDto**](DebituraWebExternalApiContractsV1TasksTaskListDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Tasks returned |  -  |
**400** | Invalid status, type, category or pagination parameters |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tasks_task_id_complete_post**
> DebituraWebExternalApiContractsV1TasksTaskDto tasks_task_id_complete_post(task_id, debitura_web_external_api_contracts_v1_tasks_task_action_request=debitura_web_external_api_contracts_v1_tasks_task_action_request)

Complete a task

Marks an open case task as done, as the Creditor app's \"Mark as done\" does. Only three task types can be completed:  - **ReplyToChat**: no reply is needed. Nothing is sent to the partner. - **ClientInputRequired**: you have done what the partner asked. As in the Creditor app, the partner is not told; the case resumes when the partner resumes it. - **MoreInfoNeeded**: you have sent the information. You must first write in the case chat (POST /cases/{caseId}/chats) or upload a file (POST /cases/{caseId}/files); otherwise 422 ClientResponseRequired. The collection partner is then told that you answered.  Any other task type returns 422 TaskNotCompletable: use its solutionUrl. Completing a task that is already solved returns it unchanged and sends nothing again, so a retry is safe.  **Who:** with an API key, `userEmail` names the team member doing it. Through a connected assistant it is always the person who connected it.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_action_request import DebituraWebExternalApiContractsV1TasksTaskActionRequest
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
    api_instance = debitura_debt_collection.TasksApi(api_client)
    task_id = 'task_id_example' # str | 
    debitura_web_external_api_contracts_v1_tasks_task_action_request = debitura_debt_collection.DebituraWebExternalApiContractsV1TasksTaskActionRequest() # DebituraWebExternalApiContractsV1TasksTaskActionRequest |  (optional)

    try:
        # Complete a task
        api_response = api_instance.tasks_task_id_complete_post(task_id, debitura_web_external_api_contracts_v1_tasks_task_action_request=debitura_web_external_api_contracts_v1_tasks_task_action_request)
        print("The response of TasksApi->tasks_task_id_complete_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->tasks_task_id_complete_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **task_id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_tasks_task_action_request** | [**DebituraWebExternalApiContractsV1TasksTaskActionRequest**](DebituraWebExternalApiContractsV1TasksTaskActionRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1TasksTaskDto**](DebituraWebExternalApiContractsV1TasksTaskDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Task completed (or already solved) |  -  |
**400** | Missing or unknown userEmail |  -  |
**404** | No task of your account with this ID |  -  |
**422** | TaskNotCompletable or ClientResponseRequired |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tasks_task_id_get**
> DebituraWebExternalApiContractsV1TasksTaskDto tasks_task_id_get(task_id)

Get one task

Returns one task of your account, open or solved, with its `category`, `actions` and solutionUrl. Use it after a `task.created` or `task.solved` webhook to read what the task needs.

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
    api_instance = debitura_debt_collection.TasksApi(api_client)
    task_id = 'task_id_example' # str | 

    try:
        # Get one task
        api_response = api_instance.tasks_task_id_get(task_id)
        print("The response of TasksApi->tasks_task_id_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->tasks_task_id_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **task_id** | **str**|  | 

### Return type

[**DebituraWebExternalApiContractsV1TasksTaskDto**](DebituraWebExternalApiContractsV1TasksTaskDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Task returned |  -  |
**404** | No task of your account with this ID |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tasks_task_id_rate_post**
> DebituraWebExternalApiContractsV1TasksTaskDto tasks_task_id_rate_post(task_id, debitura_web_external_api_contracts_v1_tasks_rate_task_request=debitura_web_external_api_contracts_v1_tasks_rate_task_request)

Rate the collection partner

Answers an open ReviewPartner task with a rating of the collection partner on a closed case, the same review as in the Creditor app. **Only a signed-in person, through a connected assistant (MCP), may rate**: the answers must be that person's own. An API key gets 422 PersonRequired; it can skip the request instead (POST /tasks/{taskId}/skip).  `explanationClarity` (did the partner explain why collection was not possible: Yes, Somewhat or No) is required when the case closed without a successful collection, and not allowed otherwise. Rating a case twice returns the first rating's task unchanged.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_rate_task_request import DebituraWebExternalApiContractsV1TasksRateTaskRequest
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
    api_instance = debitura_debt_collection.TasksApi(api_client)
    task_id = 'task_id_example' # str | 
    debitura_web_external_api_contracts_v1_tasks_rate_task_request = debitura_debt_collection.DebituraWebExternalApiContractsV1TasksRateTaskRequest() # DebituraWebExternalApiContractsV1TasksRateTaskRequest |  (optional)

    try:
        # Rate the collection partner
        api_response = api_instance.tasks_task_id_rate_post(task_id, debitura_web_external_api_contracts_v1_tasks_rate_task_request=debitura_web_external_api_contracts_v1_tasks_rate_task_request)
        print("The response of TasksApi->tasks_task_id_rate_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->tasks_task_id_rate_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **task_id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_tasks_rate_task_request** | [**DebituraWebExternalApiContractsV1TasksRateTaskRequest**](DebituraWebExternalApiContractsV1TasksRateTaskRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1TasksTaskDto**](DebituraWebExternalApiContractsV1TasksTaskDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Rating saved; the task is solved |  -  |
**400** | Invalid scores or explanationClarity |  -  |
**404** | No task of your account with this ID |  -  |
**422** | PersonRequired or TaskNotCompletable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tasks_task_id_skip_post**
> DebituraWebExternalApiContractsV1TasksTaskDto tasks_task_id_skip_post(task_id, debitura_web_external_api_contracts_v1_tasks_task_action_request=debitura_web_external_api_contracts_v1_tasks_task_action_request)

Skip a partner rating

Declines an open ReviewPartner task: no rating of the collection partner is given for this case. Any other task type returns 422 TaskNotCompletable. Skipping a request that is already closed returns the task unchanged.  **Who:** with an API key, `userEmail` names the team member doing it; they must be an admin or user of your account. Through a connected assistant it is always the person who connected it.

### Example

* Api Key Authentication (ApiKey):
* Bearer (JWT) Authentication (Bearer):

```python
import debitura_debt_collection
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_action_request import DebituraWebExternalApiContractsV1TasksTaskActionRequest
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
    api_instance = debitura_debt_collection.TasksApi(api_client)
    task_id = 'task_id_example' # str | 
    debitura_web_external_api_contracts_v1_tasks_task_action_request = debitura_debt_collection.DebituraWebExternalApiContractsV1TasksTaskActionRequest() # DebituraWebExternalApiContractsV1TasksTaskActionRequest |  (optional)

    try:
        # Skip a partner rating
        api_response = api_instance.tasks_task_id_skip_post(task_id, debitura_web_external_api_contracts_v1_tasks_task_action_request=debitura_web_external_api_contracts_v1_tasks_task_action_request)
        print("The response of TasksApi->tasks_task_id_skip_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling TasksApi->tasks_task_id_skip_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **task_id** | **str**|  | 
 **debitura_web_external_api_contracts_v1_tasks_task_action_request** | [**DebituraWebExternalApiContractsV1TasksTaskActionRequest**](DebituraWebExternalApiContractsV1TasksTaskActionRequest.md)|  | [optional] 

### Return type

[**DebituraWebExternalApiContractsV1TasksTaskDto**](DebituraWebExternalApiContractsV1TasksTaskDto.md)

### Authorization

[ApiKey](../README.md#ApiKey), [Bearer](../README.md#Bearer)

### HTTP request headers

 - **Content-Type**: application/json-patch+json, application/json, text/json, application/*+json
 - **Accept**: text/plain, application/json, text/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Rating request skipped (or already closed) |  -  |
**400** | Missing or unknown userEmail |  -  |
**403** | The person may not change rating requests |  -  |
**404** | No task of your account with this ID |  -  |
**422** | TaskNotCompletable |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

