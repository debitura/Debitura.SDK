# DebituraWebExternalApiContractsV1CasesTimelineItemDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**note_id** | **str** | On a note in the collecting partner&#39;s own case timeline: the note&#39;s id, for use with PATCH /cases/{id}/notes/{noteId}. Absent on every other item and in every other timeline. | [optional] 
**visibility** | **str** | On a note in the collecting partner&#39;s own case timeline: who sees the note, \&quot;shared\&quot; or \&quot;private\&quot;. Absent on every other item and in every other timeline. Private notes appear only in the collecting firm&#39;s own timeline. | [optional] 
**var_date** | **datetime** |  | [optional] 
**type** | **str** |  | 
**title** | **str** |  | 
**description** | **str** |  | 
**related_cases** | [**List[DebituraWebExternalApiContractsV1CasesTimelineRelatedCaseDto]**](DebituraWebExternalApiContractsV1CasesTimelineRelatedCaseDto.md) | Related cases that the authenticated timeline viewer may open. Merge timeline entries use these safe references instead of exposing persisted case identifiers in text. | [optional] 
**actor** | [**DebituraWebExternalApiContractsV1CasesTimelineActorDto**](DebituraWebExternalApiContractsV1CasesTimelineActorDto.md) |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_web_external_api_contracts_v1_cases_timeline_item_dto import DebituraWebExternalApiContractsV1CasesTimelineItemDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraWebExternalApiContractsV1CasesTimelineItemDto from a JSON string
debitura_web_external_api_contracts_v1_cases_timeline_item_dto_instance = DebituraWebExternalApiContractsV1CasesTimelineItemDto.from_json(json)
# print the JSON string representation of the object
print(DebituraWebExternalApiContractsV1CasesTimelineItemDto.to_json())

# convert the object into a dict
debitura_web_external_api_contracts_v1_cases_timeline_item_dto_dict = debitura_web_external_api_contracts_v1_cases_timeline_item_dto_instance.to_dict()
# create an instance of DebituraWebExternalApiContractsV1CasesTimelineItemDto from a dict
debitura_web_external_api_contracts_v1_cases_timeline_item_dto_from_dict = DebituraWebExternalApiContractsV1CasesTimelineItemDto.from_dict(debitura_web_external_api_contracts_v1_cases_timeline_item_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


