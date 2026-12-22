# DebituraDomainServicesCompanyLookupsFoundDetailDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**value** | **str** |  | [optional] 
**certainty** | **str** |  | [optional] 
**source** | **str** |  | [optional] 
**found_at** | **str** |  | [optional] 
**role** | **str** |  | [optional] 
**hover_text** | **str** |  | [optional] 
**can_ask_to_stop** | **bool** |  | [optional] 

## Example

```python
from debitura_debt_collection.models.debitura_domain_services_company_lookups_found_detail_dto import DebituraDomainServicesCompanyLookupsFoundDetailDto

# TODO update the JSON string below
json = "{}"
# create an instance of DebituraDomainServicesCompanyLookupsFoundDetailDto from a JSON string
debitura_domain_services_company_lookups_found_detail_dto_instance = DebituraDomainServicesCompanyLookupsFoundDetailDto.from_json(json)
# print the JSON string representation of the object
print(DebituraDomainServicesCompanyLookupsFoundDetailDto.to_json())

# convert the object into a dict
debitura_domain_services_company_lookups_found_detail_dto_dict = debitura_domain_services_company_lookups_found_detail_dto_instance.to_dict()
# create an instance of DebituraDomainServicesCompanyLookupsFoundDetailDto from a dict
debitura_domain_services_company_lookups_found_detail_dto_from_dict = DebituraDomainServicesCompanyLookupsFoundDetailDto.from_dict(debitura_domain_services_company_lookups_found_detail_dto_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


