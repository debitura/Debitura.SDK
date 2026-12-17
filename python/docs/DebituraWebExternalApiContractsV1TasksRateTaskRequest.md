# DebituraWebExternalApiContractsV1TasksRateTaskRequest

A rating of the collection partner on a closed case, answering a ReviewPartner task. The answers must come from the signed-in person: only a connected assistant (MCP) may send this, never an API key.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**score** | **int** | How satisfied the person is with the result of the case (or, if nothing was collected, how it was handled), 1-5. | 
**communication_score** | **int** | The partner&#39;s communication and professionalism, 1-5. | 
**recommendation_score** | **int** | How likely the person is to recommend the partner, 0-10. Only Debitura sees this answer. | 
**explanation_clarity** | **str** | Did the partner explain why collection was not possible: Yes, Somewhat or No. Required when the case closed without a successful collection, and not allowed otherwise. | [optional] 
**comment** | **str** | Optional free-text feedback. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_rate_task_request import DebituraWebExternalApiContractsV1TasksRateTaskRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1TasksRateTaskRequest from a JSON string
debitura_web_external_api_contracts_v1_tasks_rate_task_request_instance = DebituraWebExternalApiContractsV1TasksRateTaskRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1TasksRateTaskRequest.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_tasks_rate_task_request_dict = debitura_web_external_api_contracts_v1_tasks_rate_task_request_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1TasksRateTaskRequest from a dict
debitura_web_external_api_contracts_v1_tasks_rate_task_request_from_dict = DebituraWebExternalApiContractsV1TasksRateTaskRequest.from_dict(debitura_web_external_api_contracts_v1_tasks_rate_task_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


