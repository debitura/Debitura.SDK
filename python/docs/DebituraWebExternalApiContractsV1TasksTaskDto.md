# DebituraWebExternalApiContractsV1TasksTaskDto

A creditor-facing action item (\"task\") — something the platform needs the client to do before a case can proceed (e.g. reply to a chat, sign a contract, assign a bank account).              Every task carries a SolutionUrl — an absolute link identical to the one used inside the Creditor app — where a human can take the required action. API-actionable tasks also carry a non-null Action pointing at the exact API call that resolves them.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The task&#39;s unique ID. | [optional] 
**type** | **str** | Stable string code for the task type (e.g. &#x60;\&quot;ReplyToChat\&quot;&#x60;). This is the public, additive-safe contract — it does NOT track the internal integer enum used in storage. | [optional] 
**type_label** | **str** | Human-readable label for Type (e.g. \&quot;Reply to chat\&quot;). | [optional] 
**title** | **str** | Short task title, as shown in the Creditor app. | [optional] 
**description** | **str** | Optional longer description of what the task requires. | [optional] 
**status** | **str** | Either &#x60;\&quot;Open\&quot;&#x60; or &#x60;\&quot;Solved\&quot;&#x60;. | [optional] 
**case_id** | **str** | The case (collection case / invoice) this task belongs to, when applicable. A case-level AssignBankAccount request has a case ID. Account-level tasks have a null case ID. | [optional] 
**case_reference** | **str** | Your reference for CaseId, if any. | [optional] 
**lead_id** | **str** | The lead this task belongs to, if any. Populated for lead-scoped tasks, and for the quote-review tasks (&#x60;IncumbentLegalQuotePending&#x60;, &#x60;ReviewQuotes&#x60;) — which are attached to a case but decided on the lead, so those carry both &#x60;caseId&#x60; and &#x60;leadId&#x60;, and their &#x60;solutionUrl&#x60; points at the lead. Null for every other task type. On the rare quote-review row with no lead recorded, &#x60;leadId&#x60; is null and &#x60;solutionUrl&#x60; falls back to the case page — the two never disagree. | [optional] 
**deadline** | **datetime** | When this task is due, if a deadline is set. | [optional] 
**date_created** | **datetime** | When the task was created. | [optional] 
**date_solved** | **datetime** | When the task was resolved, if it has been. | [optional] 
**solution_url** | **str** | Absolute URL — identical to the one the Creditor app itself links to — where a human can resolve this task. Always present, regardless of whether Action is populated. | [optional] 
**action** | [**DebituraWebExternalApiContractsV1TasksTaskActionDto**](DebituraWebExternalApiContractsV1TasksTaskActionDto.md) |  | [optional] 
**category** | **str** | &#x60;\&quot;setup\&quot;&#x60; for work a person does once in the Creditor app (contracts, payout bank account, KYC, accepting a             partner transfer, account-level tasks that close themselves); &#x60;\&quot;case\&quot;&#x60; for day-to-day work on a case. | [optional] 
**actions** | [**List[DebituraWebExternalApiContractsV1TasksTaskActionDto]**](DebituraWebExternalApiContractsV1TasksTaskActionDto.md) | Every API call that can act on this open task, with the real IDs filled in. Empty when no API call applies (use SolutionUrl) and on solved tasks. | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_tasks_task_dto import DebituraWebExternalApiContractsV1TasksTaskDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1TasksTaskDto from a JSON string
debitura_web_external_api_contracts_v1_tasks_task_dto_instance = DebituraWebExternalApiContractsV1TasksTaskDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1TasksTaskDto.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_tasks_task_dto_dict = debitura_web_external_api_contracts_v1_tasks_task_dto_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1TasksTaskDto from a dict
debitura_web_external_api_contracts_v1_tasks_task_dto_from_dict = DebituraWebExternalApiContractsV1TasksTaskDto.from_dict(debitura_web_external_api_contracts_v1_tasks_task_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


