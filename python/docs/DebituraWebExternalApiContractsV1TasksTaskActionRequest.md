# DebituraWebExternalApiContractsV1TasksTaskActionRequest

Who completes or skips a task. Through a connected assistant (MCP) the person is always the user who connected it, and the field may be left out. With an API key it is required.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**user_email** | **str** | Email address of the team member doing this. Must be an active member of your team (GET /users). Required with an API key; through a connected assistant it defaults to the connected user. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_action_request import DebituraWebExternalApiContractsV1TasksTaskActionRequest

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1TasksTaskActionRequest from a JSON string
debitura_web_external_api_contracts_v1_tasks_task_action_request_instance = DebituraWebExternalApiContractsV1TasksTaskActionRequest.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1TasksTaskActionRequest.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_tasks_task_action_request_dict = debitura_web_external_api_contracts_v1_tasks_task_action_request_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1TasksTaskActionRequest from a dict
debitura_web_external_api_contracts_v1_tasks_task_action_request_from_dict = DebituraWebExternalApiContractsV1TasksTaskActionRequest.from_dict(debitura_web_external_api_contracts_v1_tasks_task_action_request_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


